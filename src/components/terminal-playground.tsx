"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useRouter } from "next/navigation";
import { binDecode, epochConvert, filetimeConvert, hexDecode, hexdump, lsbBits, magic, parseHexBytes, rot13, xorHex } from "./playground/tools";
import { Tour } from "./playground/tour";
import { ShareModal, type CardData } from "./playground/share-card";

/* ------------------------------------------------------------------ *
 *  Static, honest content — nothing here is invented investigation data
 * ------------------------------------------------------------------ */

interface Line {
  kind: "input" | "output" | "error" | "success" | "accent" | "banner";
  text: string;
}

const BANNER = [
  "  ____  _____  _____  _   _  ____   _  _____  ____    ___  ___ ",
  " |  _ \\|  ___||  ___|| \\ | ||  _ \\ / \\|_   _|/ ___|  / _ \\|_ _|",
  " | |_) | |__  | |__  |  \\| || |_) / _ \\ | | | |     | | | | | ",
  " |  _ <|  __| |  __| | . ` ||  _ < / _ \\| | | |     | | | | | ",
  " | |_) | |___ | |___ | |\\  || |_) / ___ \\ | | | |___| |_| || | ",
  " |____/|_____| |_____|_| \\_||____/_/   \\_\\_|  \\_____|\\___/|___|",
];

const README = [
  "FORENSYRA — a student-led digital forensics & incident response collective.",
  "",
  "We document investigations the way they should be done: lawful, verified,",
  "hash-fresh, chain-of-custody intact, and published so others can learn.",
  "",
  "Type 'help' for the commands. 'missions' starts a defensive drill.",
];

const HELP_GROUPS: Array<{ head: string; rows: Array<[string, string]> }> = [
  {
    head: "Navigation",
    rows: [
      ["open <page>", "Jump to a page (try: open case001)"],
      ["clear", "Clear the screen (Ctrl+L)"],
      ["exit", "Sign off"],
    ],
  },
  {
    head: "Case workspace",
    rows: [
      ["ls", "List the workspace"],
      ["cd <dir>", "Change directory (try: cd cases)"],
      ["pwd", "Print working directory"],
      ["tree", "Print the whole evidence tree"],
      ["cat <file>", "Read a file (try: cat README.md)"],
      ["grep <word>", "Search every file (try: grep hash)"],
      ["find <term>", "Search file names"],
      ["file <name>", "What kind of file is it?"],
      ["stat <path>", "File metadata"],
    ],
  },
  {
    head: "Forensic tools",
    rows: [
      ["hash <text>", "Real SHA-256, computed in your browser"],
      ["sha256sum <text>", "Same as hash — the Linux way"],
      ["base64 <text>", "Encode text; -d decodes"],
      ["strings <file>", "Print readable sequences"],
      ["entropy <text>", "How random does it look?"],
      ["hex <file|text>", "Hex dump; hex -d decodes hex"],
      ["epoch <n>", "Unix time to UTC and IST"],
      ["magic <bytes>", "Identify a file by its first bytes"],
      ["rot13 <text>", "Classic shift cipher"],
      ["filetime <n>", "Windows FILETIME to date"],
      ["lsb -c 1 <nums>", "Lowest bit of a colour channel"],
      ["bin -d <bits>", "Binary to text"],
      ["xor <key> <hex>", "Single or multi byte XOR decode"],
      ["tools", "List the curated DFIR toolkit"],
      ["datasets", "List practice evidence"],
    ],
  },
  {
    head: "Collective brief",
    rows: [
      ["roles", "List the specialisations"],
      ["ethics", "Rules of engagement"],
      ["roadmap", "What we're building, in phases"],
    ],
  },
  {
    head: "Games & badges",
    rows: [
      ["type", "Typing drill — speed + accuracy"],
      ["missions", "List the DFIR missions"],
      ["mission <id>", "Open a mission (try: mission m1)"],
      ["submit <id> <ans>", "Answer a stage (checked on the server)"],
      ["hint <id>", "Buy a hint for 25 points"],
      ["score", "Your points"],
      ["code", "Show your resume code"],
      ["resume <code>", "Continue on any device"],
      ["leaderboard", "Rankings; 'leaderboard join <name>'"],
      ["certificate <name>", "Your finished-case certificate"],
      ["share", "Make a share card"],
      ["tour", "Replay the guided tour"],
      ["badges", "Show the badge locker"],
      ["neofetch", "System + badge summary"],
      ["sudo *", "Try your luck 🙂"],
    ],
  },
];

const COMMAND_NAMES = [
  "about",
  "badges",
  "base64",
  "banner",
  "case001",
  "cat",
  "cd",
  "clear",
  "date",
  "datasets",
  "entropy",
  "ethics",
  "exit",
  "find",
  "file",
  "grep",
  "hash",
  "help",
  "history",
  "ls",
  "mission",
  "missions",
  "neofetch",
  "open",
  "pwd",
  "readme",
  "roles",
  "roadmap",
  "sha256sum",
  "stat",
  "strings",
  "submit",
  "hint",
  "score",
  "leaderboard",
  "certificate",
  "share",
  "tour",
  "hex",
  "code",
  "resume",
  "filetime",
  "lsb",
  "bin",
  "xor",
  "epoch",
  "magic",
  "rot13",
  "tools",
  "tree",
  "type",
  "uptime",
  "whoami",
  "sudo",
];

const ROLES = [
  "lead-forensic-investigator",
  "evidence-custodian-chain-of-custody",
  "endpoint-forensics-analyst",
  "timeline-forensic-reporting-analyst",
  "threat-intelligence-osint-analyst",
  "legal-digital-evidence-advisor",
  "coordinator-operations",
  "network-forensics-analyst",
  "memory-malware-analysis-analyst",
  "cloud-forensics-analyst",
  "mobile-device-forensics-analyst",
  "multimedia-forensics-analyst",
  "ai-forensics-ai-security-analyst",
];

const ETHICS = [
  "1. Lawful and authorised — nothing without consent.",
  "2. Evidence preserved — hash first, work on copies.",
  "3. Honest findings — report what the evidence actually says.",
  "4. Privacy respected — no unnecessary data, ever.",
  "5. Teach openly — publish method, not secrets.",
];

const ROADMAP = [
  "Phase 1 — Found the collective: roles, ethics, first mock case.",
  "Phase 2 — Case File 001: full investigation, published report.",
  "Phase 3 — Case Files 002 and 003 across new evidence types.",
  "Phase 4 — Open learn library and member portfolios.",
];

const TOOLS: Array<[string, string]> = [
  ["autopsy", "Disk forensics platform on The Sleuth Kit"],
  ["volatility 3", "Memory forensics framework"],
  ["kape", "Targeted Windows artifact collection"],
  ["velociraptor", "Endpoint visibility at scale"],
  ["eric zimmerman's tools", "Windows artifact parsers"],
  ["wireshark", "Packet analysis"],
  ["plaso", "Super timelines"],
  ["yara", "Malware pattern matching"],
  ["cyberchef", "Encoding & transformation recipes"],
  ["remnux / flare vm", "Malware analysis distributions"],
];

const DATASETS = [
  "NIST CFReDS        reference disk / memory images",
  "Digital Corpora    disk & memory captures",
  "UNB CIC            labelled network datasets",
  "Malware-Traffic    real infection PCAPs",
  "VirusShare         curated malware corpus",
];

const ROUTES: Record<string, string> = {
  home: "/",
  about: "/about",
  roles: "/roles",
  matcher: "/roles/matcher",
  team: "/team",
  projects: "/projects",
  case001: "/projects/case-file-001",
  case002: "/projects/case-file-002",
  case003: "/projects/case-file-003",
  writeups: "/writeups",
  learn: "/resources",
  datasets: "/resources/datasets",
  tools: "/resources/tools",
  roadmap: "/roadmap",
  ethics: "/ethics",
  join: "/join",
  apply: "/apply",
  contact: "/contact",
  security: "/security",
  playground: "/playground",
};

/* ------------------------------------------------------------------ *
 *  Virtual file system
 * ------------------------------------------------------------------ */

interface FSFile {
  kind: "file";
  name: string;
  content: string[];
  /** Evidence served by /api/playground: not in this bundle. */
  remote?: string;
}
interface FSDir {
  kind: "dir";
  name: string;
  children: FSNode[];
}
type FSNode = FSFile | FSDir;

const CASE001 = [
  "CASE FILE 001 — The Data Leakage Investigation",
  "Status: active · self-paced",
  "The founding team is working the case now.",
  "Source: NIST CFReDS public practice images (about 6 GB)",
  "Evidence: Windows 7 PC image, two USB images, one CD image,",
  "          seed files and reference hash lists.",
  "Scenario: an insider leaks research to a rival using email,",
  "          personal cloud storage, USB drives and a CD.",
  "Open it: open case001",
];

const CASE002 = ["CASE FILE 002 — [SEALED]", "", "Opens after Case File 001 closes."];

const CASE003 = ["CASE FILE 003 — [SEALED]", "", "Opens after Case File 001 closes."];

const TOOL_DOC: Record<string, string[]> = {
  "autopsy.md": [
    "Autopsy — open-source disk forensics on The Sleuth Kit.",
    "Best for: ingesting disk images, browsing file systems,",
    "recovering deleted files, timeline creation, keyword search.",
  ],
  "volatility.md": [
    "Volatility 3 — memory forensics framework.",
    "Best for: RAM captures, process listing, network connections,",
    "injected code detection, symbol resolution.",
  ],
  "wireshark.md": [
    "Wireshark — packet analysis.",
    "Best for: capture vs display filters, following streams,",
    "protocol hierarchy, extracting files, confirming C2 traffic.",
  ],
  "kape.md": [
    "KAPE — targeted Windows artifact collection & processing.",
    "Best for: fast triage when a full image is not possible.",
  ],
  "velociraptor.md": [
    "Velociraptor — endpoint visibility at scale via VQL hunts.",
    "Best for: answering one question across many hosts.",
  ],
};

/* ------------------------------------------------------------------ *
 *  Case 001 training evidence — simulated excerpts for the missions
 * ------------------------------------------------------------------ */

const TRAINING_README = [
  "CASE 001 — TRAINING EVIDENCE (SIMULATED)",
  "",
  "Ten missions in five levels (Easy to Master), two stages each, then a final case.",
  "Every file here is a simulated training excerpt. Not real evidence.",
  "Evidence is served from the server as you read it. Answers are never",
  "in the page: the server checks them. Some files stay sealed until you",
  "clear the stage that opens them.",
  "",
  "'missions' lists them, 'mission <id>' opens one, 'submit <id> <answer>'",
  "checks it, 'hint <id>' costs 25 points. 'code' shows your resume code.",
];

const rf = (name: string, folder: string): FSFile => ({
  kind: "file",
  name,
  content: [],
  remote: `${folder}/${name}`,
});

const FS: FSDir = {
  kind: "dir",
  name: "/",
  children: [
    { kind: "file", name: "README.md", content: README },
    { kind: "file", name: "ethics.md", content: ETHICS },
    { kind: "file", name: "roadmap.md", content: ROADMAP },
    {
      kind: "dir",
      name: "cases",
      children: [
        { kind: "file", name: "case-file-001.md", content: CASE001 },
        { kind: "file", name: "case-file-002.md", content: CASE002 },
        { kind: "file", name: "case-file-003.md", content: CASE003 },
        {
          kind: "dir",
          name: "001-training",
          children: [
            { kind: "file", name: "README.txt", content: TRAINING_README },
            { kind: "dir", name: "intake", children: [rf("seed-notes.txt", "intake"), rf("hashes.txt", "intake"), rf("custody-log.txt", "intake")] },
            { kind: "dir", name: "logs", children: [rf("tz-note.txt", "logs"), rf("auth.log", "logs")] },
            { kind: "dir", name: "devices", children: [rf("assets.csv", "devices"), rf("mount-table.txt", "devices"), rf("setupapi.log", "devices"), rf("copy-journal.txt", "devices")] },
            { kind: "dir", name: "mail", children: [rf("message.eml", "mail")] },
            { kind: "dir", name: "mobile", children: [rf("messages.txt", "mobile"), rf("photos-exif.txt", "mobile")] },
            { kind: "dir", name: "net", children: [rf("dns.txt", "net"), rf("flows.txt", "net")] },
            { kind: "dir", name: "registry", children: [rf("run-keys.txt", "registry"), rf("userassist.txt", "registry"), rf("key-meta.txt", "registry")] },
            { kind: "dir", name: "memory", children: [rf("pslist.txt", "memory"), rf("netscan.txt", "memory"), rf("cmdline.txt", "memory")] },
            { kind: "dir", name: "cloud", children: [rf("allowlist.txt", "cloud"), rf("audit.jsonl", "cloud")] },
            { kind: "dir", name: "image", children: [rf("pixels.txt", "image"), rf("meta.txt", "image"), rf("payload.hex", "image")] },
          ],
        },
      ],
    },
    {
      kind: "dir",
      name: "roles",
      children: ROLES.map((role, index) => {
        const n = String(index + 1).padStart(2, "0");
        return {
          kind: "file" as const,
          name: `${n}-${role}.md`,
          content: [
            `# ${role}`,
            "",
            `Specialisation No. ${index + 1}. Full brief: open roles`,
          ],
        };
      }),
    },
    {
      kind: "dir",
      name: "tools",
      children: Object.entries(TOOL_DOC).map(([name, content]) => ({
        kind: "file" as const,
        name,
        content,
      })),
    },
    {
      kind: "dir",
      name: "learn",
      children: [
        {
          kind: "file",
          name: "library.json",
          content: [
            "{",
            '  "note": "Index of our on-site Learn library.",',
            '  "groups": ["start-here", "references", "datasets", "tools", "standards", "reading", "case-toolkit"],',
            '  "url": "/resources"',
            "}",
          ],
        },
        {
          kind: "file",
          name: "dfir-basics.md",
          content: [
            "1) Preserve the trace — image first, analyse second.",
            "2) Verify every hash before you touch the data.",
            "3) Record what you did; a method is evidence too.",
            "4) Poke nothing live — read-only until you know.",
          ],
        },
      ],
    },
    {
      kind: "file",
      name: "hidden-treasure.txt",
      content: [
        "You found the hidden file! Nice one, investigator.",
        "Use: open apply",
      ],
    },
  ],
};

/* ------------------------------------------------------------------ *
 *  FS helpers
 * ------------------------------------------------------------------ */

function joinPath(base: string, next: string): string {
  const parts = next.startsWith("/") ? [] : base.split("/").filter(Boolean);
  for (const raw of next.split("/")) {
    const seg = raw.trim();
    if (!seg || seg === "." || seg === "~") continue;
    if (seg === "..") parts.pop();
    else parts.push(seg);
  }
  return parts.join("/");
}

function lookup(path: string): FSNode | null {
  let node: FSNode = FS;
  for (const seg of path.split("/").filter(Boolean)) {
    if (node.kind !== "dir") return null;
    const child: FSNode | undefined = node.children.find((c) => c.name === seg);
    if (!child) return null;
    node = child;
  }
  return node;
}

function sortedChildren(dir: FSDir): FSNode[] {
  return [...dir.children].sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === "dir" ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

function walk(node: FSNode, base = ""): Array<{ path: string; node: FSNode }> {
  const out: Array<{ path: string; node: FSNode }> = [];
  out.push({ path: base, node });
  if (node.kind !== "dir") return out;
  for (const child of sortedChildren(node)) {
    out.push(...walk(child, base ? `${base}/${child.name}` : child.name));
  }
  return out;
}

function tabulate(rows: string[], pad = 16): string[] {
  return rows.map((r) => {
    const [left, ...rest] = r.split("\t");
    return `  ${left.padEnd(pad)}${rest.join(" ")}`;
  });
}

/* ------------------------------------------------------------------ *
 *  Crypto helpers
 * ------------------------------------------------------------------ */

async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/* ------------------------------------------------------------------ *
 *  Games & progression
 * ------------------------------------------------------------------ */

const TYPE_PHRASES: Array<{ title: string; text: string }> = [
  { title: "Order of Volatility", text: "capture live memory before disk and logs" },
  { title: "Hash Verification", text: "verify the sha256 before touching the image" },
  { title: "Chain of Custody", text: "record what you collected and when you did it" },
  { title: "Timeline Analysis", text: "correlate artefacts into a super timeline" },
  { title: "Network Triage", text: "isolate the beacon then preserve the packets" },
  { title: "Memory Analysis", text: "volatility exposes processes hidden in ram" },
  { title: "Registry Recon", text: "run keys persistence leaves a forensic trace" },
  { title: "USB Forensics", text: "removable device history answers who copied what" },
  { title: "Cloud Footprint", text: "the artefacts survive in browser timezones" },
  { title: "Mobile Evidence", text: "faraday isolation prevents remote wipe" },
  { title: "Compression", text: "zlib streams inside docx files hide their content" },
  { title: "Entropy", text: "high entropy often means encrypted or compressed data" },
];

interface BadgeDef {
  id: string;
  name: string;
  hint: string;
}

const BADGES: BadgeDef[] = [
  { id: "first-steps", name: "Persistence", hint: "run 10 commands" },
  { id: "explorer", name: "Cartographer", hint: "use 8 different commands" },
  { id: "hasher", name: "Integrity Audit", hint: "hash 3 times" },
  { id: "fast-hands", name: "Swift Strokes", hint: "30+ wpm in a drill" },
  { id: "sharp-eye", name: "Precision Tool", hint: "95% accuracy at 40+wpm" },
  { id: "m1", name: "Night Watch", hint: "Easy: mission m1" },
  { id: "m2", name: "Pocket Truth", hint: "Easy: mission m2" },
  { id: "m3", name: "Chain of Custody", hint: "Medium: mission m3" },
  { id: "m4", name: "Removable Truth", hint: "Medium: mission m4" },
  { id: "m5", name: "Dead Drop", hint: "Hard: mission m5" },
  { id: "m6", name: "Beacon Hunter", hint: "Hard: mission m6" },
  { id: "m7", name: "Hive Reader", hint: "Expert: mission m7" },
  { id: "m8", name: "Ghost Hunter", hint: "Expert: mission m8" },
  { id: "m9", name: "Cloud Walker", hint: "Master: mission m9" },
  { id: "m10", name: "Unseen", hint: "Master: mission m10" },
  { id: "sweep", name: "Case Cracker", hint: "complete missions m1 to m10" },
  { id: "ctf", name: "Glass Harp", hint: "crack the final case" },
  { id: "unaided", name: "Unaided", hint: "finish everything with zero hints" },
  { id: "toolsmith", name: "Toolsmith", hint: "use hex, epoch, magic, filetime, lsb, xor" },
  { id: "sudo", name: "Privilege Denied", hint: "try sudo" },
  { id: "treasure", name: "Hidden Treasure", hint: "cat the secret file" },
];

interface MissionDef {
  id: string;
  title: string;
  level: number;
  stages: string[][];
}

const LEVELS = ["Easy", "Medium", "Hard", "Expert", "Master"];
const LEVEL_POINTS = [50, 100, 150, 200, 300];

const MISSIONS: MissionDef[] = [
  {
    id: "m1", title: "Night Watch", level: 1,
    stages: [
      ["The file server was touched while the office slept. Folder: logs/.", "Read the time note first. Logs are UTC, the office is IST.", "Stage 1: which person (not a service account) signed in during quiet hours?"],
      ["Stage 2: how many minutes did that person's quiet-hours session last?"],
    ],
  },
  {
    id: "m2", title: "Pocket Evidence", level: 1,
    stages: [
      ["A seized handset. Folder: mobile/.", "Stage 1: which number sent the deleted message that carries coordinates?"],
      ["Stage 2: which photo was taken at exactly those coordinates? Give the file name."],
    ],
  },
  {
    id: "m3", title: "Chain of Custody", level: 2,
    stages: [
      ["Four images came in. Folder: intake/. One digest fingerprints the seized evidence.", "Stage 1: which image label is the real evidence?"],
      ["Chains break where a signature is missing.", "Stage 2: hash '<image label>|<person who broke the chain>' and submit the first 8 characters of the digest."],
    ],
  },
  {
    id: "m4", title: "Removable Truth", level: 2,
    stages: [
      ["Use the m1 session window (UTC). Folder: devices/.", "Stage 1: serial of the unregistered drive mounted inside that window."],
      ["Stage 2: how many MB reached that drive successfully? Whole number."],
    ],
  },
  {
    id: "m5", title: "Dead Drop", level: 3,
    stages: [
      ["A suspicious mail sits in mail/. The From name is theatre.", "Stage 1: which workstation really sent it?"],
      ["The body is wrapped twice and ends in a number.", "Stage 2: when does the pickup window open? IST, HH:MM."],
    ],
  },
  {
    id: "m6", title: "Packet Whisper", level: 3,
    stages: [
      ["Network logs in net/: DNS and flows, epoch times.", "Stage 1: which domain beacons on a steady rhythm?"],
      ["Stage 2: how many bytes did the infected host (10.0.0.42) send to that domain's IP? Count only that host and that IP."],
    ],
  },
  {
    id: "m7", title: "Registry Hive", level: 4,
    stages: [
      ["Autoruns and UserAssist in registry/. Signed software is not the problem.", "Stage 1: which unsigned autorun value actually ran repeatedly?"],
      ["Clearing stage 1 unseals registry/key-meta.txt.", "Stage 2: when was the Run key last written? UTC, HH:MM:SS."],
    ],
  },
  {
    id: "m8", title: "Ghost Process", level: 4,
    stages: [
      ["A memory image in memory/. Healthy Windows starts svchost.exe from services.exe.", "Stage 1: which ip:port does the impostor svchost talk to (ESTABLISHED)?"],
      ["Clearing stage 1 unseals memory/cmdline.txt.", "Stage 2: what is the campaign name hidden in its command line?"],
    ],
  },
  {
    id: "m9", title: "Cloud Trace", level: 5,
    stages: [
      ["Cloud audit in cloud/. Partner ranges are allowed. Everything else is not.", "Stage 1: which access key id acted from outside policy?"],
      ["Stage 2: how many distinct objects did that key successfully take from the payroll bucket?"],
    ],
  },
  {
    id: "m10", title: "Hidden in Plain Sight", level: 5,
    stages: [
      ["An innocent image in image/. A colleague says the red channel carries something.", "Stage 1: what is the hidden XOR key? Two hex characters."],
      ["Clearing stage 1 unseals image/payload.hex.", "Stage 2: decode the payload. What does it say?"],
    ],
  },
  {
    id: "ctf", title: "Final Case: Glass Harp", level: 5,
    stages: [
      [
        "Open only after m1 to m10. Join your ten stage-2 answers with '|'",
        "in order: m1|m2|...|m10 (exactly as you submitted them).",
        "Hash that string. Flag = FX{ + first 12 hex characters + }.",
        "submit ctf FX{...}",
      ],
    ],
  },
];

const POINTS_FINAL = 500;
const HINT_COST = 25;
function stagePoints(m: MissionDef): number {
  return m.id === "ctf" ? POINTS_FINAL : LEVEL_POINTS[m.level - 1];
}

/* ------------------------------------------------------------------ *
 *  Storage
 * ------------------------------------------------------------------ */

const STORAGE = {
  badges: "fx-terminal-badges",
  missions: "fx-terminal-missions-v2",
  migrated: "fx-terminal-v2-migrated",
  typing: "fx-terminal-typing",
  proofs: "fx-terminal-proofs-v3",
  hints: "fx-terminal-hints-v3",
  tour: "fx-terminal-tour-v1",
  name: "fx-terminal-name",
  sealed: "fx-terminal-cleared-v3",
  code: "fx-terminal-code",
} as const;

interface MissionState {
  opened: string[];
  steps: Record<string, boolean[]>;
}

const MISSION_BADGE_IDS = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10"];
type Proofs = Record<string, string[]>;

function storageGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function storageSet(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

/* ------------------------------------------------------------------ *
 *  Component
 * ------------------------------------------------------------------ */

export function TerminalPlayground() {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>(() => [
    ...BANNER.map((text) => ({ kind: "banner" as const, text })),
    { kind: "output" as const, text: "" },
    {
      kind: "output" as const,
      text: "forensyra simulated shell — nothing touches a real system.",
    },
    { kind: "output" as const, text: "type 'help' for commands, 'missions' for drills." },
  ]);
  const [cwd, setCwd] = useState("");
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [busy, setBusy] = useState(false);
  const [badges, setBadges] = useState<string[]>([]);
  const [proofs, setProofs] = useState<Proofs>({});
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showTour, setShowTour] = useState(false);
  const [card, setCard] = useState<CardData | null>(null);
  const [playerName, setPlayerName] = useState("");
  const codeRef = useRef<string>("");
  const [askName, setAskName] = useState<string | null>(null);
  const runRef = useRef<((c: string) => Promise<void>) | null>(null);
  const remoteCache = useRef<Map<string, string[]>>(new Map());
  const hintLevels = useRef<Record<string, number>>({});
  const toolsUsed = useRef<Set<string>>(new Set());
  const [openedMissions, setOpenedMissions] = useState<string[]>([]);
  const [stats, setStats] = useState<{ best: number; drills: number }>({ best: 0, drills: 0 });
  const [rowCount, setRowCount] = useState(0);
  const uniqueCommandsRef = useRef<Set<string>>(new Set());
  const hashCountRef = useRef(0);
  const [typing, setTyping] = useState<{ phrase: string; title: string; id: number } | null>(null);
  const typingStartRef = useRef<number | null>(null);
  const [liveStats, setLiveStats] = useState<{ wpm: number; accuracy: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef<number>(0);

  /* refs mirroring latest state so callbacks stay stable */
  const badgesRef = useRef(badges);
  const proofsRef = useRef(proofs);
  const hintsRef = useRef(hintsUsed);
  const nameRef = useRef(playerName);
  const openedMissionsRef = useRef(openedMissions);
  const statsRef = useRef(stats);
  useEffect(() => {
    badgesRef.current = badges;
    proofsRef.current = proofs;
    hintsRef.current = hintsUsed;
    nameRef.current = playerName;
    openedMissionsRef.current = openedMissions;
    statsRef.current = stats;
  }, [badges, proofs, openedMissions, stats, hintsUsed, playerName]);

  /* ---------------- persistence hydration ---------------- */
  useEffect(() => {
    // Deferred so the state read happens after paint, not during render.
    const frame = window.requestAnimationFrame(() => {
      mountedRef.current = Date.now();
      const storedBadges = storageGet<string[]>(STORAGE.badges, []);
      if (!storageGet<boolean>(STORAGE.migrated, false)) {
        // v2: missions were redesigned and now only count after being opened.
        // Mission badges earned under the old rules reset so they can be earned for real.
        const kept = storedBadges.filter((b) => !MISSION_BADGE_IDS.includes(b));
        setBadges(kept);
        storageSet(STORAGE.badges, kept);
        storageSet(STORAGE.migrated, true);
      } else {
        setBadges(storedBadges);
      }
      const missionState = storageGet<MissionState>(STORAGE.missions, { opened: [], steps: {} });
      setOpenedMissions(missionState.opened);
      setProofs(storageGet<Proofs>(STORAGE.proofs, {}));
      setHintsUsed(storageGet<number>(STORAGE.hints, 0));
      setPlayerName(storageGet<string>(STORAGE.name, ""));
      codeRef.current = storageGet<string>(STORAGE.code, "");
      if (!storageGet<boolean>(STORAGE.tour, false)) setShowTour(true);
      setStats(storageGet<{ best: number; drills: number }>(STORAGE.typing, { best: 0, drills: 0 }));
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  /* ---------------- responsive placeholder ---------------- */
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* ---------------- auto-scroll ---------------- */
  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines, typing]);

  const push = useCallback((...next: Line[]) => {
    setLines((previous) => [...previous, ...next].slice(-400));
  }, []);

  const award = useCallback(
    (id: string) => {
      if (badgesRef.current.includes(id)) return;
      badgesRef.current = [...badgesRef.current, id];
      setBadges(badgesRef.current);
      storageSet(STORAGE.badges, badgesRef.current);
      const badge = BADGES.find((b) => b.id === id);
      if (badge) {
        push({
          kind: "success",
          text: `🎖  Badge earned: ${badge.name} — ${badge.hint}`,
        });
      }
    },
    [push],
  );

  const persistMissions = useCallback(() => {
    storageSet(STORAGE.missions, { opened: openedMissionsRef.current, steps: {} });
  }, []);

  const openMission = useCallback(
    (id: string) => {
      if (openedMissionsRef.current.includes(id)) return;
      openedMissionsRef.current = [...openedMissionsRef.current, id];
      setOpenedMissions(openedMissionsRef.current);
      persistMissions();
    },
    [persistMissions],
  );

  const bumpCommands = useCallback(
    (command: string) => {
      setRowCount((prevValue) => prevValue + 1);
      uniqueCommandsRef.current.add(command);
      const count = rowCount + 1;
      if (count >= 10) award("first-steps");
      if (uniqueCommandsRef.current.size >= 8) award("explorer");
      if (hashCountRef.current >= 3) award("hasher");
    },
    [award, rowCount],
  );

  // Mission progress is server-verified now; typing results stay local.
  const checkCommands = useCallback((ctx: { key: string; arg: string; wpm?: number; accuracy?: number }) => {
    void ctx;
  }, []);

  const api = useCallback(async (payload: Record<string, unknown>) => {
    const res = await fetch("/api/playground", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: codeRef.current, ...payload, proofs: proofsRef.current }),
    });
    return (await res.json()) as Record<string, unknown> & { ok?: boolean; error?: string };
  }, []);

  /** Stage the player is on: number of cleared stages, 1-based next. */
  const clearedCount = useCallback((id: string) => (proofsRef.current[id] ?? []).filter(Boolean).length, []);
  const missionDone = useCallback(
    (m: MissionDef) => m.stages.length > 0 && clearedCount(m.id) >= m.stages.length,
    [clearedCount],
  );
  const computeScore = useCallback(() => {
    let score = 0;
    MISSIONS.forEach((m) => {
      const n = clearedCount(m.id);
      score += m.id === "ctf" ? n * POINTS_FINAL : n * stagePoints(m);
    });
    return Math.max(0, score - HINT_COST * hintsRef.current);
  }, [clearedCount]);
  const buildCard = useCallback((): CardData => {
    const core = MISSIONS.filter((m) => m.stages.length > 0 && m.id !== "ctf");
    return {
      name: nameRef.current,
      badges: badgesRef.current.length,
      badgeTotal: BADGES.length,
      score: computeScore(),
      maxScore: MISSIONS.reduce((a, m) => a + m.stages.length * stagePoints(m), 0),
      missions: core.filter(missionDone).length,
      missionTotal: core.length,
      levelsDone: LEVELS.filter((_, li) => core.filter((m) => m.level === li + 1).every(missionDone)).length,
      hints: hintsRef.current,
      bestWpm: statsRef.current.best,
      certified: badgesRef.current.includes("ctf"),
      seed: codeRef.current,
    };
  }, [computeScore, missionDone]);

  const ensureCode = useCallback(async (): Promise<string> => {
    if (codeRef.current) return codeRef.current;
    if (!nameRef.current) return "";
    try {
      const res = await api({ op: "newsave", name: nameRef.current, hints: hintsRef.current });
      if (res.ok && typeof res.code === "string") {
        codeRef.current = res.code;
        storageSet(STORAGE.code, res.code);
        return res.code;
      }
    } catch {
      /* offline: keep local save only */
    }
    return "";
  }, [api]);

  const readNode = useCallback(
    async (node: FSFile): Promise<string[]> => {
      if (!node.remote) return node.content;
      const cached = remoteCache.current.get(node.remote);
      if (cached) return cached;
      try {
        const res = await api({ op: "evidence", path: node.remote });
        if (res.ok && Array.isArray(res.lines)) {
          remoteCache.current.set(node.remote, res.lines as string[]);
          return res.lines as string[];
        }
        return [`${node.name}: ${res.error ?? "unavailable"}`];
      } catch {
        return [`${node.name}: evidence server unreachable. Try again.`];
      }
    },
    [api],
  );

  const runCommand = useCallback(
    async (raw: string) => {
      const command = raw.trim();
      if (!command) return;

      if (askName) {
        push({ kind: "input", text: command });
        const clean = command.replace(/[^A-Za-z0-9 _.-]/g, "").trim().slice(0, 20);
        if (clean.length < 2) {
          push({ kind: "error", text: "name needs 2 to 20 letters, digits, space, dot, dash or underscore. try again." });
          return;
        }
        const next = askName;
        setPlayerName(clean);
        nameRef.current = clean;
        storageSet(STORAGE.name, clean);
        setAskName(null);
        push({ kind: "success", text: `welcome, ${clean}. your score and leaderboard entry use this name.` });
        codeRef.current = "";
        const code = await ensureCode();
        if (code) {
          push(
            { kind: "accent", text: `resume code: ${code}` },
            { kind: "output", text: "progress saves on this device and on the server. on any device: resume " + code },
          );
        } else {
          push({ kind: "output", text: "server save unavailable right now. progress stays on this device." });
        }
        window.setTimeout(() => void runRef.current?.(`mission ${next}`), 0);
        return;
      }

      if (typing) {
        // typing submission
        const typed = command;
        const elapsed = typingStartRef.current ? Date.now() - typingStartRef.current : 0;
        const minutes = Math.max(elapsed / 60000, 0.001);
        const wpm = Math.min(250, Math.round(typed.length / 5 / minutes));
        const target = typing.phrase;
        let misses = 0;
        for (let i = 0; i < Math.max(typed.length, target.length); i++) {
          if (typed[i] !== target[i]) misses += 1;
        }
        const accuracy = Math.max(0, Math.round(100 - (misses / target.length) * 100));
        push({ kind: "input", text: typed });
        push({ kind: "success", text: `results  wpm ${wpm}  accuracy ${accuracy}%` });
        const newStats = { best: Math.max(statsRef.current.best, wpm), drills: statsRef.current.drills + 1 };
        setStats(newStats);
        storageSet(STORAGE.typing, newStats);
        if (wpm >= 30) award("fast-hands");
        if (wpm >= 40 && accuracy >= 95) award("sharp-eye");
        checkCommands({ key: "@typing-done", arg: typed, wpm, accuracy });
        setTyping(null);
        setLiveStats(null);
        typingStartRef.current = null;
        setValue("");
        return;
      }

      push({ kind: "input", text: command });
      setHistory((prev) => [command, ...prev].slice(0, 100));
      setHistoryIndex(-1);

      const [name, ...rest] = command.split(/\s+/);
      const argument = rest.join(" ").trim();
      const key = name.toLowerCase();
      const out = (...rows: string[]) =>
        push(...rows.map((text) => ({ kind: "output" as const, text })));

      bumpCommands(key);
      // deferred for hash — the step/badge lines should follow the digest
      if (key !== "hash" && key !== "sha256sum") checkCommands({ key, arg: argument });

      switch (key) {
        case "help":
        case "?": {
          const rows: string[] = [];
          HELP_GROUPS.forEach((group) => {
            rows.push(group.head);
            tabulate(group.rows.map(([c, d]) => `${c}\t${d}`), 20).forEach((l) =>
              rows.push(l),
            );
            rows.push("");
          });
          out(...rows);
          return;
        }

        case "about":
        case "readme":
          out(...README);
          return;

        case "ls": {
          const dir = lookup(cwd);
          if (dir?.kind === "dir") {
            out(
              ...sortedChildren(dir).map((n) => (n.kind === "dir" ? `${n.name}/` : n.name)),
            );
          } else {
            out(`ls: cannot access ${cwd || "/"}`);
          }
          return;
        }

        case "tree": {
          const rows = walk(lookup(cwd) ?? FS).map(({ path, node }) => {
            const depth = path.split("/").filter(Boolean).length;
            return `${"│  ".repeat(depth)}${node.kind === "dir" ? "" : "├─ "}${node.name}`;
          });
          out(...rows);
          return;
        }

        case "cd": {
          if (!argument) {
            setCwd("");
            return;
          }
          const next = joinPath(cwd, argument);
          const target = lookup(next);
          if (target?.kind === "dir") setCwd(next);
          else out(`cd: no such directory: ${argument}`);
          return;
        }

        case "pwd":
          out(`/${cwd}`);
          return;

        case "cat": {
          if (!argument) {
            out("usage: cat <file>");
            return;
          }
          const path = joinPath(cwd, argument);
          const node = lookup(path);
          if (node?.kind === "file") {
            if (node.remote) setBusy(true);
            const rows = await readNode(node);
            setBusy(false);
            out(...rows);
            if (path.endsWith("hidden-treasure.txt")) award("treasure");
          } else if (node?.kind === "dir") {
            out(`cat: ${argument}: is a directory`);
          } else {
            out(`cat: ${argument}: no such file. Try: ls`);
          }
          return;
        }

        case "file": {
          if (!argument) {
            out("usage: file <name>");
            return;
          }
          const path = joinPath(cwd, argument);
          const node = lookup(path);
          if (!node) out(`${argument}: cannot open`);
          else if (node.kind === "dir") out(`${node.name}: directory`);
          else if (node.remote) out(`${node.name}: data, evidence file. Look inside: cat, strings, hex`);
          else if (node.name.endsWith(".json")) out(`${node.name}: JSON text data`);
          else if (node.name.endsWith(".md")) out(`${node.name}: Markdown document, ASCII text`);
          else out(`${node.name}: ASCII text`);
          return;
        }

        case "stat": {
          if (!argument) {
            out("usage: stat <path>");
            return;
          }
          const path = joinPath(cwd, argument);
          const node = lookup(path);
          if (!node) out(`stat: cannot stat ${argument}`);
          else
            out(
              `  Path: /${path}`,
              `  Type: ${node.kind}`,
              node.kind === "dir"
                ? `  Children: ${sortedChildren(node).length}`
                : node.remote
                  ? "  Lines: (served on read)"
                  : `  Lines: ${node.content.length}`,
            );
          return;
        }

        case "find": {
          if (!argument) {
            out("usage: find <term>");
            return;
          }
          const target = argument.toLowerCase();
          const hits = walk(FS)
            .filter(
              ({ path, node }) =>
                path.toLowerCase().includes(target) ||
                node.name.toLowerCase().includes(target),
            )
            .slice(0, 30)
            .map(({ path, node }) => (node.kind === "dir" ? `${path}/` : path));
          out(...(hits.length ? hits : [`no name matches "${argument}"`]));
          return;
        }

        case "grep": {
          if (!argument) {
            out("usage: grep <pattern>");
            return;
          }
          const needle = argument.toLowerCase();
          const results: string[] = [];
          setBusy(true);
          const entries = walk(FS).filter((e) => e.node.kind === "file");
          const bodies = await Promise.all(
            entries.map(async (e) => ({
              path: e.path,
              rows: e.node.kind === "file" ? await readNode(e.node) : [],
            })),
          );
          setBusy(false);
          for (const body of bodies) {
            body.rows.forEach((row, lineNo) => {
              if (row.toLowerCase().includes(needle) && !/sealed:/.test(row) && results.length < 60) {
                results.push(`  ${body.path}:${lineNo + 1}\t${row.trim()}`);
              }
            });
          }
          if (results.length === 0) results.push(`no matches for "${argument}"`);
          push(...results.map((text) => ({ kind: "output" as const, text })));
          return;
        }

        case "hash":
        case "sha256sum": {
          if (!argument) {
            out("usage: hash <text>", "example: hash digital evidence");
            return;
          }
          setBusy(true);
          push({ kind: "output", text: "computing …" });
          try {
            const digest = await sha256Hex(argument);
            hashCountRef.current += 1;
            push({ kind: "success", text: digest });
            if (hashCountRef.current >= 3) award("hasher");
            checkCommands({ key, arg: argument });
          } catch {
            out("hash: browser refused to compute a digest.");
          } finally {
            setBusy(false);
          }
          return;
        }

        case "base64": {
          const decoding = /^-d\s+/.test(argument);
          const payload = decoding ? argument.split(/\s+/).slice(1).join(" ") : argument;
          if (!payload) {
            out("usage: base64 <text>  ·  base64 -d <text>");
            return;
          }
          try {
            if (decoding) {
              push({ kind: "success", text: atob(payload) || "· decode returned nothing ·" });
            } else {
              push({ kind: "success", text: btoa(payload) });
            }
          } catch {
            out("base64: invalid input.");
          }
          return;
        }

        case "strings": {
          if (!argument) {
            out("usage: strings <file>");
            return;
          }
          const path = joinPath(cwd, argument);
          const node = lookup(path);
          if (node?.kind === "file") {
            const rows = await readNode(node);
            out(...rows.filter((r) => /[ -~]{4,}/.test(r)).slice(0, 40));
          } else out(`strings: ${argument}: no such file`);
          return;
        }

        case "entropy": {
          const sample = argument || "digital forensics makes entropy measurable";
          const freq: Record<string, number> = {};
          for (const ch of sample) freq[ch] = (freq[ch] ?? 0) + 1;
          const len = sample.length;
          let h = 0;
          for (const count of Object.values(freq)) {
            const p = count / len;
            h -= p * Math.log2(p);
          }
          out(`  entropy: ${h.toFixed(3)} bits/char  (${len} chars, 0–4.7 scale)`);
          return;
        }

        case "roles":
          out(
            `specialisations (${ROLES.length}):`,
            ...tabulate(ROLES.map((r, i) => `${String(i + 1).padStart(2, "0")}\t${r}`), 8),
            "",
            "not sure? open matcher",
          );
          return;

        case "tools":
          out(...tabulate(TOOLS.map(([n, d]) => `${n}\t${d}`), 24));
          return;

        case "datasets":
          out(...DATASETS);
          return;

        case "roadmap":
          out(...ROADMAP);
          return;

        case "ethics":
          out(...ETHICS);
          return;

        case "case001":
        case "case002":
        case "case003":
        case "case": {
          const number = key === "case" ? (argument.endsWith("3") ? "003" : argument.endsWith("2") ? "002" : "001") : key.slice(4);
          const path = joinPath("", `cases/case-file-${number}.md`);
          const node = lookup(path);
          if (node?.kind === "file") out(...node.content);
          else out(`case: unknown. Try: ls cases`);
          return;
        }

        case "open": {
          if (!argument) {
            out(
              "usage: open <page>",
              `targets: ${Object.keys(ROUTES).slice(0, 10).join(", ")} …`,
            );
            return;
          }
          const route = ROUTES[argument.toLowerCase().replace(/^\//, "")];
          if (!route) {
            out(`open: unknown target "${argument}".`);
            return;
          }
          out(`opening ${route} …`);
          router.push(route);
          return;
        }

        case "banner":
          push(...BANNER.map((text) => ({ kind: "banner" as const, text })));
          out("");
          return;

        case "neofetch": {
          const secs = Math.round((Date.now() - (mountedRef.current || Date.now())) / 1000);
          const missionCount = MISSIONS.filter((m) => m.id !== "ctf" && missionDone(m)).length;
          push(...BANNER.map((text) => ({ kind: "banner" as const, text })));
          out(
            "",
            `  user     visitor@forensyra`,
            `  cwd      /${cwd}`,
            `  badges   ${badges.length}/${BADGES.length}`,
            `  missions   ${missionCount}/10 complete`,
            `  drills   ${stats.drills}   best ${stats.best} wpm`,
            `  uptime   ${secs}s`,
            "",
            "  preserve the trace. prove the story.",
          );
          return;
        }

        case "date":
          out(`${new Date().toISOString()}  (UTC)`);
          return;

        case "uptime": {
          const secs = Math.round((Date.now() - (mountedRef.current || Date.now())) / 1000);
          out(`shell up ${secs}s · real sha256 hashing ready`);
          return;
        }

        case "whoami":
          out("visitor@forensyra — welcome. Start with: help");
          return;

        case "history": {
          if (argument === "-c") {
            setHistory([]);
            out("history cleared");
            return;
          }
          out(
            ...(history.length
              ? [...history].reverse().map((h, i) => `  ${i + 1}\t${h}`)
              : ["  empty"]),
          );
          return;
        }

        case "missions": {
          out("DFIR missions: 5 levels, 2 missions each, 2 stages each");
          LEVELS.forEach((lvl, li) => {
            out("", `  ${lvl.toUpperCase()}  (${LEVEL_POINTS[li]} pts per stage)`);
            MISSIONS.filter((m) => m.level === li + 1 && m.id !== "ctf").forEach((m) => {
              const n = clearedCount(m.id);
              const marker = n >= m.stages.length ? "✔" : n > 0 ? "◐" : "·";
              out(`    [${marker}] ${m.id.padEnd(4)} ${m.title.padEnd(22)} ${n}/${m.stages.length}`);
            });
          });
          const finalDef = MISSIONS.find((m) => m.id === "ctf");
          const fn = finalDef ? clearedCount("ctf") : 0;
          out("", `  FINAL  (500 pts)`, `    [${fn ? "✔" : "·"}] ctf  Glass Harp (needs m1 to m10)`);
          out("", `score ${computeScore()} · hints used ${hintsRef.current}`, "open: mission <id> · answer: submit <id> <answer> · hint: hint <id> (-25)");
          return;
        }

        case "mission": {
          if (!argument) {
            out("usage: mission <id>", "list: missions");
            return;
          }
          const def = MISSIONS.find((m) => m.id === argument.toLowerCase());
          if (!def) {
            out(`mission: unknown "${argument}". List: missions`);
            return;
          }
          if (!nameRef.current) {
            setAskName(def.id);
            out("before the first mission: what name should go on your score and the leaderboard?", "type a name (2 to 20 characters) and press Enter.");
            return;
          }
          openMission(def.id);
          const n = clearedCount(def.id);
          out(`mission ${def.id} — ${def.title}  [${def.id === "ctf" ? "FINAL" : LEVELS[def.level - 1]} · ${stagePoints(def)} pts/stage]`, "");
          if (n >= def.stages.length) {
            out("  every stage cleared.");
          } else {
            def.stages.slice(0, n).forEach((_, i) => out(`  ✓ stage ${i + 1} cleared`));
            out("", ...def.stages[n]);
          }
          out("", `progress: ${n}/${def.stages.length} · answer: submit ${def.id} <answer>`);
          return;
        }

        case "submit": {
          const [missionId, ...flagParts] = argument.split(/\s+/);
          const answer = flagParts.join(" ").trim();
          if (!missionId || !answer) {
            out("usage: submit <mission> <answer>", "stage-by-stage. open one first: missions");
            return;
          }
          const def = MISSIONS.find((m) => m.id === missionId.toLowerCase());
          if (!def) {
            out(`submit: unknown mission "${missionId}". List: missions`);
            return;
          }
          if (def.stages.length === 0) {
            out(`mission ${def.id} closes itself once m1 to m5 are done.`);
            return;
          }
          if (!openedMissionsRef.current.includes(def.id)) {
            out(`open the mission first: mission ${def.id}`);
            return;
          }
          const n = clearedCount(def.id);
          if (n >= def.stages.length) {
            out(`mission ${def.id} is already closed.`);
            return;
          }
          setBusy(true);
          try {
            await ensureCode();
            const res = await api({ op: "submit", mission: def.id, stage: n + 1, answer });
            if (res.ok && typeof res.proof === "string") {
              const list = [...(proofsRef.current[def.id] ?? [])];
              list[n] = res.proof;
              proofsRef.current = { ...proofsRef.current, [def.id]: list };
              setProofs(proofsRef.current);
              storageSet(STORAGE.proofs, proofsRef.current);
              hintLevels.current[`${def.id}.${n + 1}`] = 0;
              push({ kind: "success", text: `stage ${n + 1} cleared  (+${stagePoints(def)} pts)` });
              if (codeRef.current) push({ kind: "accent", text: `progress saved · resume code ${codeRef.current}` });
              if (n + 1 >= def.stages.length) {
                award(def.id);
                push({ kind: "success", text: `mission ${def.id} closed — ${def.title}` });
                const core = MISSIONS.filter((m) => m.stages.length > 0 && m.id !== "ctf");
                if (core.every(missionDone)) window.setTimeout(() => award("sweep"), 120);
                if (def.id === "ctf" && hintsRef.current === 0) window.setTimeout(() => award("unaided"), 240);
                if (def.id === "ctf") {
                  out("", `case cracked, ${nameRef.current}. posting your score to the leaderboard …`);
                  try {
                    await ensureCode();
                    const posted = await api({ op: "score", name: nameRef.current, hints: hintsRef.current });
                    if (posted.ok) push({ kind: "success", text: `score ${String(posted.score)} ${posted.global ? "posted to the global board" : "verified (global board off, kept on this device)"}` });
                    else push({ kind: "error", text: `leaderboard: ${posted.error ?? "refused"}` });
                  } catch {
                    out("leaderboard: server unreachable. run: leaderboard join");
                  }
                  out("run: certificate  then: share");
                }
              } else {
                out("", ...def.stages[n + 1]);
              }
            } else if (res.error) {
              push({ kind: "error", text: `submit: ${res.error}` });
            } else {
              push({ kind: "error", text: "rejected. the evidence says otherwise. keep digging." });
            }
          } catch {
            push({ kind: "error", text: "submit: server unreachable. Try again." });
          } finally {
            setBusy(false);
          }
          return;
        }

        case "hint": {
          const def = MISSIONS.find((m) => m.id === argument.toLowerCase());
          if (!def || def.stages.length === 0) {
            out("usage: hint <mission>   (each hint costs 25 points)");
            return;
          }
          const n = clearedCount(def.id);
          if (!openedMissionsRef.current.includes(def.id) || n >= def.stages.length) {
            out(`open an unfinished mission first: mission ${def.id}`);
            return;
          }
          const k = `${def.id}.${n + 1}`;
          const level = (hintLevels.current[k] ?? 0) + 1;
          setBusy(true);
          try {
            await ensureCode();
            const res = await api({ op: "hint", mission: def.id, stage: n + 1, level });
            if (res.ok && typeof res.hint === "string") {
              hintLevels.current[k] = level;
              const used = typeof res.hints === "number" ? Math.max(res.hints as number, hintsRef.current) : hintsRef.current + 1;
              hintsRef.current = used;
              setHintsUsed(used);
              storageSet(STORAGE.hints, used);
              push({ kind: "accent", text: `hint (${level}) · -${HINT_COST} pts: ${res.hint}` });
            } else {
              out("no more hints for this stage. you have everything you need.");
            }
          } catch {
            push({ kind: "error", text: "hint: server unreachable." });
          } finally {
            setBusy(false);
          }
          return;
        }

        case "score":
          out(`score ${computeScore()}  ·  hints used ${hintsRef.current} (-${HINT_COST} each)  ·  badges ${badges.length}/${BADGES.length}`);
          return;

        case "leaderboard": {
          if (/^join(\s|$)/i.test(argument)) {
            const name = argument.replace(/^join\s*/i, "").trim() || nameRef.current;
            if (!name) {
              out("usage: leaderboard join <name>");
              return;
            }
            setBusy(true);
            try {
              await ensureCode();
              const res = await api({ op: "score", name, hints: hintsRef.current });
              if (res.ok) {
                push({ kind: "success", text: `score ${String(res.score)} ${res.global ? "posted to the global board" : "verified (global board not switched on, kept locally)"}` });
                setPlayerName(name.slice(0, 20));
                storageSet(STORAGE.name, name.slice(0, 20));
              } else push({ kind: "error", text: `leaderboard: ${res.error ?? "refused"}` });
            } catch {
              out("leaderboard: server unreachable.");
            } finally {
              setBusy(false);
            }
            return;
          }
          setBusy(true);
          try {
            const res = (await api({ op: "board" })) as { rows?: Array<{ name: string; score: number }>; configured?: boolean };
            out("INVESTIGATORS (server-verified, global)");
            if (res.configured && res.rows?.length) {
              res.rows.forEach((r, i) => out(`  ${String(i + 1).padStart(2)}. ${r.name.padEnd(20)} ${r.score}`));
            } else if (res.configured) {
              out("  no entries yet. Be the first: finish the final case, then: leaderboard join <name>");
            } else {
              out("  global board is not switched on for this site yet (needs a free Redis store).", "  your device board below still works.");
            }
            out("", "THIS DEVICE", `  score ${computeScore()}  ·  best typing ${stats.best} wpm over ${stats.drills} drills`, "", "join the global board after the final case: leaderboard join <name>");
          } catch {
            out("leaderboard: server unreachable.");
          } finally {
            setBusy(false);
          }
          return;
        }

        case "certificate": {
          const typed = argument.replace(/[^A-Za-z0-9 _.-]/g, "").trim().slice(0, 20);
          if (typed) {
            setPlayerName(typed);
            nameRef.current = typed;
            storageSet(STORAGE.name, typed);
          }
          if (!badgesRef.current.includes("ctf")) {
            out("certificate: crack the final case first. missions, then: mission ctf");
            return;
          }
          if (!nameRef.current) {
            out("usage: certificate <your name>");
            return;
          }
          setCard(buildCard());
          return;
        }

        case "share":
          if (argument) {
            const typed = argument.replace(/[^A-Za-z0-9 _.-]/g, "").trim().slice(0, 20);
            setPlayerName(typed);
            nameRef.current = typed;
            storageSet(STORAGE.name, typed);
          }
          setCard(buildCard());
          return;

        case "code":
          if (codeRef.current) out(`resume code: ${codeRef.current}`, `on any device: resume ${codeRef.current}`);
          else out("no resume code yet. start a mission and enter your name.");
          return;

        case "resume": {
          if (!argument) {
            out("usage: resume <code>   example: resume ABCD-2345");
            return;
          }
          setBusy(true);
          try {
            const res = await api({ op: "resume", code: argument });
            if (res.ok && res.proofs && typeof res.code === "string") {
              const restored = res.proofs as Proofs;
              proofsRef.current = restored;
              setProofs(restored);
              storageSet(STORAGE.proofs, restored);
              hintsRef.current = Number(res.hints ?? 0);
              setHintsUsed(hintsRef.current);
              storageSet(STORAGE.hints, hintsRef.current);
              const nm = String(res.name ?? "");
              nameRef.current = nm;
              setPlayerName(nm);
              storageSet(STORAGE.name, nm);
              codeRef.current = res.code;
              storageSet(STORAGE.code, res.code);
              const opened = MISSIONS.filter((m) => (restored[m.id] ?? []).length > 0).map((m) => m.id);
              openedMissionsRef.current = Array.from(new Set([...openedMissionsRef.current, ...opened]));
              setOpenedMissions(openedMissionsRef.current);
              persistMissions();
              remoteCache.current.clear();
              MISSIONS.forEach((m) => {
                if (clearedCount(m.id) >= m.stages.length) award(m.id);
              });
              const core = MISSIONS.filter((m) => m.id !== "ctf");
              if (core.every(missionDone)) award("sweep");
              if (missionDone(MISSIONS[MISSIONS.length - 1]) && hintsRef.current === 0) award("unaided");
              push({ kind: "success", text: `welcome back, ${nm}. score ${computeScore()} · hints used ${hintsRef.current}` });
              out("run: missions   to see where you stopped");
            } else {
              push({ kind: "error", text: `resume: ${res.error ?? "not found"}` });
            }
          } catch {
            push({ kind: "error", text: "resume: server unreachable. Try again." });
          } finally {
            setBusy(false);
          }
          return;
        }

        case "filetime": {
          const rows = filetimeConvert(argument);
          if (!rows) {
            out("usage: filetime <18-digit FILETIME>");
            return;
          }
          toolsUsed.current.add("filetime");
          out(...rows);
          if (["hex", "epoch", "magic", "filetime", "lsb", "xor"].every((t) => toolsUsed.current.has(t))) award("toolsmith");
          return;
        }

        case "lsb": {
          const m = /^-c\s*([123])\s+(.*)$/.exec(argument);
          const channel = m ? Number(m[1]) : 1;
          const nums = (m ? m[2] : argument).split(/[^0-9]+/).filter(Boolean).map(Number);
          if (nums.length < 8) {
            out("usage: lsb -c <1|2|3> <r,g,b numbers...>   lowest bit of one channel");
            return;
          }
          toolsUsed.current.add("lsb");
          push({ kind: "success", text: lsbBits(nums, channel) });
          if (["hex", "epoch", "magic", "filetime", "lsb", "xor"].every((t) => toolsUsed.current.has(t))) award("toolsmith");
          return;
        }

        case "bin": {
          const payload = argument.replace(/^-d\s+/, "");
          const text = binDecode(payload);
          if (text === null) out("usage: bin -d <bits>   binary to text (needs 8+ bits)");
          else push({ kind: "success", text });
          return;
        }

        case "xor": {
          const [k, ...restHex] = argument.split(/\s+/);
          const text = k && restHex.length ? xorHex(k, restHex.join(" ")) : null;
          if (text === null) {
            out("usage: xor <key hex> <hex bytes>   example: xor 5a 2c 3b");
            return;
          }
          toolsUsed.current.add("xor");
          push({ kind: "success", text });
          if (["hex", "epoch", "magic", "filetime", "lsb", "xor"].every((t) => toolsUsed.current.has(t))) award("toolsmith");
          return;
        }

        case "tour":
          setShowTour(true);
          return;

        case "hex": {
          const decoding = /^-d\s+/.test(argument);
          const payload = decoding ? argument.replace(/^-d\s+/, "") : argument;
          if (!payload) {
            out("usage: hex <file|text>  ·  hex -d <hex string>");
            return;
          }
          toolsUsed.current.add("hex");
          if (decoding) {
            const text = hexDecode(payload);
            if (text === null) out("hex: not valid hex (needs pairs of 0-9 a-f).");
            else push({ kind: "success", text: text || "· empty ·" });
          } else {
            const node = lookup(joinPath(cwd, payload));
            if (node?.kind === "file") {
              const rows = await readNode(node);
              out(...rows.slice(0, 40).flatMap((r) => hexdump(r, 48)));
            } else {
              out(...hexdump(payload));
            }
          }
          if (["hex", "epoch", "magic", "filetime", "lsb", "xor"].every((t) => toolsUsed.current.has(t))) award("toolsmith");
          return;
        }

        case "epoch": {
          const rows = epochConvert(argument);
          if (!rows) {
            out("usage: epoch <unix seconds | 2026-11-30T03:17:12Z>");
            return;
          }
          toolsUsed.current.add("epoch");
          out(...rows);
          if (["hex", "epoch", "magic", "filetime", "lsb", "xor"].every((t) => toolsUsed.current.has(t))) award("toolsmith");
          return;
        }

        case "magic": {
          const bytes = parseHexBytes(argument);
          if (!bytes) {
            out("usage: magic <first bytes in hex>   example: magic 7f 45 4c 46");
            return;
          }
          toolsUsed.current.add("magic");
          out(`signature ${bytes.slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join(" ")}  =>  ${magic(bytes)}`);
          if (["hex", "epoch", "magic", "filetime", "lsb", "xor"].every((t) => toolsUsed.current.has(t))) award("toolsmith");
          return;
        }

        case "rot13":
          if (!argument) out("usage: rot13 <text>");
          else push({ kind: "success", text: rot13(argument) });
          return;

        case "badges":
          out(
            `badge locker — ${badges.length}/${BADGES.length}`,
            "",
            ...BADGES.map((b) => {
              const earned = badges.includes(b.id);
              return `  ${earned ? "🎖" : "·"}  ${b.name.padEnd(20)} ${earned ? "earned" : `— ${b.hint}`}`;
            }),
          );
          return;

        case "type": {
          if (argument === "reset" || argument === "abandon") {
            setTyping(null);
            setLiveStats(null);
            out("typing drill abandoned.");
            return;
          }
          const picked =
            argument && /^\d+$/.test(argument)
              ? TYPE_PHRASES[Number(argument) % TYPE_PHRASES.length]
              : TYPE_PHRASES[Math.floor(Math.random() * TYPE_PHRASES.length)];
          setTyping({ phrase: picked.text, title: picked.title, id: Date.now() });
          typingStartRef.current = null;
          setLiveStats(null);
          setValue("");
          push(
            { kind: "accent", text: `typing drill — ${picked.title}` },
            {
              kind: "output",
              text: "retype exactly, then press Enter. wpm & accuracy measured as you type.",
            },
            { kind: "output", text: "" },
            { kind: "accent", text: picked.text },
            { kind: "output", text: "" },
          );
          inputRef.current?.focus();
          return;
        }

        case "sudo":
          out(
            "sudo: this is a simulated shell. Nothing is hidden from you.",
            "— but I admire the intent.",
          );
          award("sudo");
          return;

        case "clear":
          setLines([]);
          return;

        case "exit":
          out("** Session ended. Press the browser's back button, or type 'banner'. **");
          return;

        default: {
          const nearest = COMMAND_NAMES.find(
            (n) => n.startsWith(key.slice(0, 2)) || key.includes(n.slice(0, 3)),
          );
          push({
            kind: "error",
            text: `${name}: command not found${nearest ? ` — did you mean ${nearest}?` : ""}`,
          });
          push({ kind: "output", text: "type 'help' for the command list" });
        }
      }
    },
    [api, askName, ensureCode, award, badges, buildCard, bumpCommands, checkCommands, clearedCount, computeScore, cwd, history, missionDone, openMission, push, readNode, router, stats, typing],
  );

  /* ---------------- tab completion ---------------- */
  const completions = useMemo(() => {
    const parts = value.split(/\s+/);
    if (parts.length === 1) {
      return {
        kind: "command" as const,
        hits: COMMAND_NAMES.filter((n) => n.startsWith(parts[0].toLowerCase())).sort(),
      };
    }
    const lastPart = parts[parts.length - 1];
    const argKey = parts[0].toLowerCase();
    if (argKey === "open") {
      return {
        kind: "route" as const,
        hits: Object.keys(ROUTES)
          .filter((r) => r.startsWith(lastPart.toLowerCase()))
          .sort(),
      };
    }
    const dirPath = lastPart.includes("/") ? lastPart.replace(/[^/]+$/, "") : "";
    const dirNode = lookup(joinPath(cwd, dirPath));
    const fsEntries =
      dirNode?.kind === "dir"
        ? sortedChildren(dirNode).map((n) => (n.kind === "dir" ? `${n.name}/` : n.name))
        : [];
    const stem = lastPart.includes("/") ? lastPart.split("/").pop() ?? "" : lastPart;
    return {
      kind: "file" as const,
      hits: fsEntries.filter((name) => name.startsWith(stem)).sort(),
    };
  }, [value, cwd]);

  function applyCompletion(hit: string) {
    const parts = value.split(/\s+/);
    const last = parts[parts.length - 1];
    if (parts.length === 1 || completions.kind === "command") {
      setValue(`${hit} `);
    } else {
      const base = last.includes("/") ? last.replace(/[^/]+$/, "") : "";
      parts[parts.length - 1] = base + hit;
      setValue(parts.join(" ") + (hit.endsWith("/") ? "" : " "));
    }
    inputRef.current?.focus();
  }

  function quickKey(key: string) {
    if (key === "tab") {
      if (completions.hits[0]) applyCompletion(completions.hits[0]);
      return;
    }
    if (key === "up") {
      const next = Math.min(historyIndex + 1, history.length - 1);
      if (next >= 0) {
        setHistoryIndex(next);
        setValue(history[next]);
      }
      return;
    }
    if (key === "down") {
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setValue(next >= 0 ? history[next] : "");
      return;
    }
    if (key === "clear") {
      setLines([]);
      return;
    }
    setValue((v) => v + key);
  }

  useEffect(() => {
    runRef.current = runCommand;
  }, [runCommand]);

  function closeTour() {
    setShowTour(false);
    storageSet(STORAGE.tour, true);
    inputRef.current?.focus();
  }

  function onKeydown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.ctrlKey || event.metaKey) {
      if (event.key === "l") {
        event.preventDefault();
        setLines([]);
        return;
      }
      if (event.key === "c") {
        event.preventDefault();
        if (typing) {
          setTyping(null);
          setLiveStats(null);
          push({ kind: "output", text: "typing drill abandoned (ctrl+c)." });
        }
        setValue("");
        return;
      }
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const result = completions;
      if (!result || result.hits.length === 0) return;
      const parts = value.split(/\s+/);
      const index = parts.length - 1;
      if (result.kind === "command") {
        const pick = result.hits[0];
        setValue(pick + (result.hits.length > 1 ? "" : " "));
        return;
      }
      parts[index] = result.hits[0] ?? parts[index];
      setValue(parts.join(" "));
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      if (next >= 0) {
        setHistoryIndex(next);
        setValue(history[next]);
      }
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setValue(next >= 0 ? history[next] : "");
      return;
    }
    if (event.key === "Escape" && typing) {
      event.preventDefault();
      setTyping(null);
      setLiveStats(null);
      push({ kind: "output", text: "typing drill abandoned." });
      setValue("");
      return;
    }
  }

  /* ---------------- render ---------------- */

  const prompt = `visitor@forensyra:~${cwd ? `/${cwd}` : ""}$`;

  function lineClass(kind: Line["kind"]): string {
    switch (kind) {
      case "banner":
        return "whitespace-pre text-[7.5px] leading-[1.35] text-accent sm:text-[12.5px]";
      case "input":
        return "break-words text-foreground [overflow-wrap:anywhere]";
      case "error":
        return "break-words text-danger [overflow-wrap:anywhere]";
      case "success":
        return "break-words text-success [overflow-wrap:anywhere]";
      case "accent":
        return "break-words text-accent [overflow-wrap:anywhere]";
      default:
        return "whitespace-pre-wrap break-words text-muted [overflow-wrap:anywhere]";
    }
  }

  return (
    <div
      id="fx-terminal"
      className="relative overflow-hidden rounded-2xl border border-border-gold/50 bg-[#0a0b10] shadow-[0_40px_80px_-40px] shadow-black/90"
    >
      {showTour ? <Tour onClose={closeTour} /> : null}
      {card ? <ShareModal data={card} onClose={() => setCard(null)} /> : null}
      <div className="flex items-center gap-2 border-b border-border/60 bg-background/60 px-4 py-2.5">
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-danger/70" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-warning/70" />
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="ml-2 max-w-[55%] truncate font-mono text-[11px] text-muted">
          <span className="hidden sm:inline">
            forensyra://simulated-shell — {cwd ? `~/${cwd}` : "~"}
          </span>
          <span className="sm:hidden">forensyra shell</span>
        </span>
        <span className="ml-auto shrink-0 font-mono text-[10px] whitespace-nowrap text-muted/60">
          {badges.length}/{BADGES.length} badges
        </span>
      </div>

      <div
        ref={scrollRef}
        aria-live="polite"
        aria-label="Terminal output"
        onClick={() => inputRef.current?.focus()}
        className="h-[22rem] cursor-text overflow-auto px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:h-[26rem]"
      >
        {lines.map((line, index) => (
          <p key={`${index}-${line.text.slice(0, 24)}`} className={lineClass(line.kind)}>
            {line.kind === "input" ? (
              <>
                <span className="text-accent">visitor@forensyra</span>
                <span className="text-muted">:</span>
                <span className="text-[#d4af5f]">~{cwd ? `/${cwd}` : ""}$</span> {line.text}
              </>
            ) : (
              line.text || "\u00A0"
            )}
          </p>
        ))}

        {typing ? (
          <p className="mt-1 whitespace-pre">
            {typing.phrase.split("").map((ch, i) => {
              const typedCh = value[i];
              if (typedCh === undefined) {
                return (
                  <span key={`${i}-pending`} className="text-muted/45">
                    {ch}
                  </span>
                );
              }
              return typedCh === ch ? (
                <span key={`${i}-ok`} className="text-success">
                  {typedCh}
                </span>
              ) : (
                <span key={`${i}-bad`} className="text-danger">
                  {typedCh}
                </span>
              );
            })}
          </p>
        ) : null}

        {busy ? <p className="text-muted/70">computing …</p> : null}
      </div>

      {typing ? (
        <div className="flex flex-wrap items-center gap-4 border-t border-border/60 bg-background/40 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted/70">
          <span>
            wpm <span className="text-accent">{liveStats?.wpm ?? 0}</span>
          </span>
          <span>
            accuracy <span className="text-accent">{liveStats?.accuracy ?? 100}%</span>
          </span>
          <span className="ml-auto text-muted/50">esc aborts · enter submits early</span>
        </div>
      ) : null}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          const submitted = value;
          if (typing) {
            typingStartRef.current = typingStartRef.current ?? Date.now();
          }
          setValue("");
          void runCommand(submitted);
        }}
        className="flex items-center gap-2 border-t border-border/60 bg-background/60 px-4 py-3"
      >
        <label htmlFor="fx-terminal-input" className="sr-only">
          Terminal command
        </label>
        <span
          aria-hidden="true"
          className="max-w-[48%] shrink-0 truncate font-mono text-[12.5px] text-accent sm:max-w-none"
        >
          {prompt}
        </span>
        <input
          id="fx-terminal-input"
          ref={inputRef}
          value={value}
          onChange={(event) => {
            const next = event.target.value;
            setValue(next);
            if (typing && next.length > 0) {
              // Live stats are computed here, in the event, so rendering stays pure.
              const startedAt = typingStartRef.current ?? Date.now();
              typingStartRef.current = startedAt;
              const elapsed = (Date.now() - startedAt) / 60000;
              const mismatches = next
                .split("")
                .filter((ch, i) => ch !== typing.phrase[i]).length;
              const accuracy =
                next.length === 0
                  ? 100
                  : Math.max(
                      0,
                      Math.round(
                        100 - (mismatches / Math.max(next.length, typing.phrase.length)) * 100,
                      ),
                    );
              setLiveStats({
                wpm: elapsed > 0 ? Math.min(250, Math.round(next.length / 5 / elapsed)) : 0,
                accuracy,
              });
            }
          }}
          onKeyDown={onKeydown}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder={
            askName
              ? "type your name"
              : typing
              ? isMobile
                ? "start typing…"
                : "start typing the drill text…"
              : isMobile
                ? "type a command"
                : "type a command, press Enter (tab completes)"
          }
          aria-describedby="fx-terminal-hint"
          className="min-w-0 flex-1 bg-transparent font-mono text-[12.5px] text-foreground placeholder:text-muted/50 focus:outline-none"
          style={{ caretColor: "#d6b068" }}
        />
      </form>

      <div
        className="border-t border-border/60 bg-background/50 px-3 py-2 sm:hidden"
        aria-label="Quick keys"
      >
        {value && !typing && completions.hits.length > 0 ? (
          <div className="mb-2 flex gap-1.5 overflow-x-auto pb-0.5">
            {completions.hits.slice(0, 8).map((hit) => (
              <button
                key={hit}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => applyCompletion(hit)}
                className="shrink-0 rounded-full border border-accent/50 bg-accent/10 px-3 py-1.5 font-mono text-[11px] text-accent-2"
              >
                {hit}
              </button>
            ))}
          </div>
        ) : null}
        <div className="flex gap-1.5 overflow-x-auto">
          {[
            ["tab", "Tab"],
            ["up", "↑"],
            ["down", "↓"],
            ["/", "/"],
            ["-", "-"],
            [".", "."],
            ["|", "|"],
            ["clear", "clr"],
          ].map(([k, label]) => (
            <button
              key={k}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => quickKey(k)}
              className="min-w-[2.5rem] shrink-0 rounded-md border border-border bg-background/60 px-3 py-2 font-mono text-[12px] text-muted active:border-accent/60 active:text-accent-2"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border/60 bg-background/40 px-4 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/70">
          try
        </span>
        {["help", "ls", "case001", "missions", "tour", "share", "badges", "leaderboard"].map(
          (chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => {
                setValue("");
                void runCommand(chip);
                inputRef.current?.focus();
              }}
              className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] text-muted transition hover:border-accent/60 hover:text-accent-2"
            >
              {chip}
            </button>
          ),
        )}
        <span id="fx-terminal-hint" className="sr-only">
          Up/Down arrow for history. Tab completes. Ctrl+L clears. Escape leaves the
          typing drill.
        </span>
      </div>
    </div>
  );
}