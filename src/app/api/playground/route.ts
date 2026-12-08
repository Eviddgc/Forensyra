import crypto from "node:crypto";
import { EVIDENCE, HASHES, HINTS } from "@/lib/playground-data";

/**
 * POST /api/playground — server side of the terminal playground.
 *
 * The browser never receives answers. Evidence text, the salted SHA-256 answer
 * hashes and the hints live only in src/lib/playground-data.ts (server bundle).
 * Ops: evidence, submit, hint, board-get, board-post.
 *
 * Stateless: a correct answer returns a proof token (HMAC of mission and stage).
 * Later evidence files and the final case demand the earlier proofs.
 *
 * Environment (all optional):
 *   PLAYGROUND_SECRET            HMAC key for proof tokens
 *   UPSTASH_REDIS_REST_URL/TOKEN free Redis for the global leaderboard
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SECRET = process.env.PLAYGROUND_SECRET ?? "forensyra-playground-v1-default-secret";
const STAGE_POINTS = 100;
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
  return crypto.createHmac("sha256", SECRET).update(`${mission}:${stage}`).digest("base64url").slice(0, 22);
}
function validProof(mission: string, stage: number, token: unknown): boolean {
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
      if (validProof(m, i + 1, proofs?.[m]?.[i])) score += STAGE_POINTS;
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
      const need = ["m1", "m2", "m3", "m4", "m5"];
      if (!need.every((m) => HASHES[m].every((_, i) => hasProof(proofs, `${m}.${i + 1}`)))) {
        return json({ ok: false, error: "close missions m1 to m5 first" }, 403);
      }
    }
    const answer = norm(String(body.answer ?? "")).slice(0, 200);
    const { salt, hashes } = stages[stage - 1];
    const ok = hashes.includes(sha(`${salt}:${answer}`));
    if (!ok) return json({ ok: false });
    return json({ ok: true, proof: proofFor(mission, stage), stages: stages.length });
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
    return json({ ok: true, hint: set[level - 1], cost: HINT_COST, remaining: set.length - level });
  }

  if (op === "score") {
    const name = String(body.name ?? "").replace(/[^A-Za-z0-9 _.-]/g, "").trim().slice(0, 20);
    if (name.length < 2) return json({ ok: false, error: "name needs 2 to 20 letters or digits" }, 400);
    const { score, complete } = totalScore(proofs, Number(body.hints ?? 0));
    if (!complete) return json({ ok: false, error: "finish every stage and the final case first" }, 403);
    const stored = await redis(["ZADD", "fx:playground:board", "GT", score, name]);
    return json({ ok: true, score, global: stored !== null });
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
