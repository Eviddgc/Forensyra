import crypto from "node:crypto";
import { EVIDENCE, HASHES, HINTS } from "@/lib/playground-data";

/**
 * POST /api/playground — server side of the terminal playground.
 *
 * The browser never receives answers. Evidence text, the salted SHA-256 answer
 * hashes and the hints live only in src/lib/playground-data.ts (server bundle).
 * Ops: evidence, submit, hint, score, board, newsave, resume.
 *
 * Stateless: a correct answer returns a proof token (HMAC of mission and stage).
 * Later evidence files and the final case demand the earlier proofs.
 *
 * Environment:
 *   PLAYGROUND_SECRET            HMAC key for proof tokens (required; no
 *                                default — the route fails closed without it)
 *   UPSTASH_REDIS_REST_URL/TOKEN free Redis for leaderboard and resume saves
 *
 * Resume saves: a short code points to server-held progress (proofs, hints,
 * name). Progress is written by this route on every correct answer and hint,
 * so it can be neither forged nor rolled back by the client. Without Redis
 * (local dev) an in-memory map stands in.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * HMAC key for the proof tokens. Deliberately has NO fallback: a public default
 * key would let anyone forge mission proofs, unseal the evidence and post fake
 * leaderboard scores. When the key is missing the route fails closed (503) for
 * every op that signs or verifies, rather than trusting anything a client sends.
 */
const SECRET = (process.env.PLAYGROUND_SECRET ?? "").trim();
const SECRET_READY = SECRET.length >= 16;
const LEVEL_OF: Record<string, number> = { m1: 1, m2: 1, m3: 2, m4: 2, m5: 3, m6: 3, m7: 4, m8: 4, m9: 5, m10: 5 };
const LEVEL_POINTS = [50, 100, 150, 200, 300];
const SAVE_TTL = 60 * 60 * 24 * 90;
const memSaves = new Map<string, string>();
const FINAL_POINTS = 500;
const HINT_COST = 25;
const MAX_BODY = 8_000;
const RATE_MAX = 120;
const RATE_WINDOW = 60_000;
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > RATE_MAX;
}

function norm(s: string): string {
  return s.trim().toLowerCase().replace(/^["'`]+|["'`]+$/g, "").replace(/\s+/g, " ");
}
function sha(s: string): string {
  return crypto.createHash("sha256").update(s).digest("hex");
}
function proofFor(mission: string, stage: number): string {
  if (!SECRET_READY) throw new Error("PLAYGROUND_SECRET is not configured");
  return crypto.createHmac("sha256", SECRET).update(`${mission}:${stage}`).digest("base64url").slice(0, 22);
}
function validProof(mission: string, stage: number, token: unknown): boolean {
  if (!SECRET_READY) return false;
  if (typeof token !== "string" || token.length !== 22) return false;
  const expected = proofFor(mission, stage);
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(token));
}
function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

type Proofs = Record<string, string[]>;

function hasProof(proofs: Proofs, req: string): boolean {
  const m = /^(m\d+)\.(\d+)$/.exec(req);
  if (!m) return false;
  return validProof(m[1], Number(m[2]), proofs?.[m[1]]?.[Number(m[2]) - 1]);
}

function totalScore(proofs: Proofs, hints: number): { score: number; complete: boolean } {
  let score = 0;
  let complete = true;
  for (const [m, stages] of Object.entries(HASHES)) {
    if (m === "ctf") continue;
    stages.forEach((_, i) => {
      if (validProof(m, i + 1, proofs?.[m]?.[i])) score += LEVEL_POINTS[(LEVEL_OF[m] ?? 1) - 1];
      else complete = false;
    });
  }
  const ctf = validProof("ctf", 1, proofs?.ctf?.[0]);
  if (ctf) score += FINAL_POINTS;
  else complete = false;
  return { score: Math.max(0, score - HINT_COST * Math.min(Math.max(hints, 0), 60)), complete };
}

async function redis(command: Array<string | number>): Promise<unknown> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { result?: unknown };
  return data.result ?? null;
}

const resumeHits = new Map<string, number[]>();
function resumeLimited(ip: string): boolean {
  const now = Date.now();
  const list = (resumeHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW);
  list.push(now);
  resumeHits.set(ip, list);
  if (resumeHits.size > 5000) resumeHits.clear();
  return list.length > 10;
}

interface SaveState {
  name: string;
  proofs: Proofs;
  hints: number;
  ts: number;
}
const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function newCode(): string {
  const bytes = crypto.randomBytes(8);
  const chars = Array.from(bytes, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join("");
  return `${chars.slice(0, 4)}-${chars.slice(4)}`;
}
function normCode(input: unknown): string | null {
  const raw = String(input ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (raw.length !== 8 || ![...raw].every((c) => CODE_ALPHABET.includes(c))) return null;
  return `${raw.slice(0, 4)}-${raw.slice(4)}`;
}
async function loadSave(code: string | null): Promise<SaveState | null> {
  if (!code) return null;
  const key = `fx:save:${code}`;
  const raw = process.env.UPSTASH_REDIS_REST_URL ? ((await redis(["GET", key])) as string | null) : (memSaves.get(key) ?? null);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SaveState;
  } catch {
    return null;
  }
}
async function storeSave(code: string, state: SaveState): Promise<void> {
  const key = `fx:save:${code}`;
  const value = JSON.stringify({ ...state, ts: Date.now() });
  if (process.env.UPSTASH_REDIS_REST_URL) await redis(["SET", key, value, "EX", SAVE_TTL]);
  else memSaves.set(key, value);
}
function cleanProofs(input: Proofs): Proofs {
  const out: Proofs = {};
  for (const [m, stages] of Object.entries(HASHES)) {
    const list: string[] = [];
    for (let i = 0; i < stages.length; i++) {
      if (!validProof(m, i + 1, input?.[m]?.[i])) break;
      list.push(input[m][i]);
    }
    if (list.length) out[m] = list;
  }
  return out;
}
function cleanName(v: unknown): string {
  return String(v ?? "").replace(/[^A-Za-z0-9 _.-]/g, "").trim().slice(0, 20);
}

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return json({ ok: false, error: "slow down: too many requests" }, 429);

  const text = await request.text();
  if (text.length > MAX_BODY) return json({ ok: false, error: "request too large" }, 413);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(text) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "bad request" }, 400);
  }
  const op = String(body.op ?? "");

  // Fail closed: no server-held signing key means no proof can be trusted.
  // Reading the leaderboard is the only op that needs no key.
  if (!SECRET_READY && op !== "board") {
    return json({ ok: false, error: "playground is not configured" }, 503);
  }

  const proofs = (body.proofs && typeof body.proofs === "object" ? body.proofs : {}) as Proofs;

  if (op === "evidence") {
    const path = String(body.path ?? "");
    const file = Object.prototype.hasOwnProperty.call(EVIDENCE, path) ? EVIDENCE[path] : undefined;
    if (!file) return json({ ok: false, error: "no such evidence file" }, 404);
    if (file.requires && !hasProof(proofs, file.requires)) {
      return json({ ok: false, locked: true, error: `sealed: needs clearance ${file.requires}` }, 403);
    }
    return json({ ok: true, lines: file.lines });
  }

  if (op === "submit") {
    const mission = String(body.mission ?? "");
    const stage = Number(body.stage);
    const stages = Object.prototype.hasOwnProperty.call(HASHES, mission) ? HASHES[mission] : undefined;
    if (!stages || !Number.isInteger(stage) || stage < 1 || stage > stages.length) {
      return json({ ok: false, error: "unknown mission or stage" }, 400);
    }
    if (stage > 1 && !hasProof(proofs, `${mission}.${stage - 1}`)) {
      return json({ ok: false, error: "earlier stage not cleared" }, 403);
    }
    if (mission === "ctf") {
      const need = Object.keys(LEVEL_OF);
      if (!need.every((m) => HASHES[m].every((_, i) => hasProof(proofs, `${m}.${i + 1}`)))) {
        return json({ ok: false, error: "close all ten missions first" }, 403);
      }
    }
    const answer = norm(String(body.answer ?? "")).slice(0, 200);
    const { salt, hashes } = stages[stage - 1];
    const ok = hashes.includes(sha(`${salt}:${answer}`));
    if (!ok) return json({ ok: false });
    const proof = proofFor(mission, stage);
    const code = normCode(body.code);
    const saved = await loadSave(code);
    if (code && saved) {
      const list = [...(saved.proofs[mission] ?? [])];
      list[stage - 1] = proof;
      saved.proofs[mission] = list;
      await storeSave(code, saved);
    }
    return json({ ok: true, proof, stages: stages.length, saved: Boolean(saved) });
  }

  if (op === "hint") {
    const mission = String(body.mission ?? "");
    const stage = Number(body.stage);
    const level = Number(body.level);
    const list = Object.prototype.hasOwnProperty.call(HINTS, mission) ? HINTS[mission] : undefined;
    const set = list?.[stage - 1];
    if (!set || !Number.isInteger(level) || level < 1 || level > set.length) {
      return json({ ok: false, error: "no more hints" }, 404);
    }
    const code = normCode(body.code);
    const saved = await loadSave(code);
    let hints: number | undefined;
    if (code && saved) {
      saved.hints += 1;
      hints = saved.hints;
      await storeSave(code, saved);
    }
    return json({ ok: true, hint: set[level - 1], cost: HINT_COST, remaining: set.length - level, hints });
  }

  if (op === "score") {
    const code = normCode(body.code);
    const saved = await loadSave(code);
    if (!saved) return json({ ok: false, error: "no save found for your resume code" }, 403);
    const { score, complete } = totalScore(saved.proofs, saved.hints);
    if (!complete) return json({ ok: false, error: "finish every stage and the final case first" }, 403);
    const stored = await redis(["ZADD", "fx:playground:board", "GT", score, saved.name]);
    return json({ ok: true, score, global: stored !== null });
  }

  if (op === "newsave") {
    const name = cleanName(body.name);
    if (name.length < 2) return json({ ok: false, error: "name needs 2 to 20 letters or digits" }, 400);
    const code = newCode();
    const state: SaveState = {
      name,
      proofs: cleanProofs(proofs),
      hints: Math.min(Math.max(Math.floor(Number(body.hints ?? 0)) || 0, 0), 200),
      ts: Date.now(),
    };
    await storeSave(code, state);
    return json({ ok: true, code, persistent: Boolean(process.env.UPSTASH_REDIS_REST_URL) });
  }

  if (op === "resume") {
    if (resumeLimited(ip)) return json({ ok: false, error: "too many tries, wait a minute" }, 429);
    const code = normCode(body.code);
    const saved = await loadSave(code);
    if (!code || !saved) return json({ ok: false, error: "no save found for that code" }, 404);
    return json({ ok: true, code, name: saved.name, proofs: cleanProofs(saved.proofs), hints: saved.hints });
  }

  if (op === "board") {
    const rows = (await redis(["ZREVRANGE", "fx:playground:board", 0, 9, "WITHSCORES"])) as string[] | null;
    if (!rows) return json({ ok: true, configured: Boolean(process.env.UPSTASH_REDIS_REST_URL), rows: [] });
    const out: Array<{ name: string; score: number }> = [];
    for (let i = 0; i < rows.length; i += 2) out.push({ name: rows[i], score: Number(rows[i + 1]) });
    return json({ ok: true, configured: true, rows: out });
  }

  return json({ ok: false, error: "unknown op" }, 400);
}
