/** Small client-side forensic helpers for the playground terminal. */

export function hexdump(text: string, max = 256): string[] {
  const bytes = new TextEncoder().encode(text).slice(0, max);
  const out: string[] = [];
  for (let i = 0; i < bytes.length; i += 16) {
    const chunk = bytes.slice(i, i + 16);
    const hx = Array.from(chunk, (b) => b.toString(16).padStart(2, "0")).join(" ");
    const asc = Array.from(chunk, (b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : ".")).join("");
    out.push(`${i.toString(16).padStart(8, "0")}  ${hx.padEnd(47)}  |${asc}|`);
  }
  return out;
}

/** Parse "7f 45 4c" / "7f454c" / "0x7f,0x45" into bytes, or null. */
export function parseHexBytes(input: string): number[] | null {
  const cleaned = input.replace(/0x/gi, "").replace(/[^0-9a-fA-F]/g, "");
  if (cleaned.length === 0 || cleaned.length % 2 !== 0) return null;
  const out: number[] = [];
  for (let i = 0; i < cleaned.length; i += 2) out.push(parseInt(cleaned.slice(i, i + 2), 16));
  return out;
}

export function hexDecode(input: string): string | null {
  const bytes = parseHexBytes(input);
  if (!bytes) return null;
  return Array.from(bytes, (b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : b === 0 ? "" : "·")).join("");
}

const SIGNATURES: Array<{ bytes: number[]; name: string }> = [
  { bytes: [0x25, 0x50, 0x44, 0x46], name: "PDF document" },
  { bytes: [0x7f, 0x45, 0x4c, 0x46], name: "ELF executable" },
  { bytes: [0x4d, 0x5a], name: "Windows PE executable (MZ)" },
  { bytes: [0x50, 0x4b, 0x03, 0x04], name: "ZIP archive (also docx, xlsx, jar)" },
  { bytes: [0xff, 0xd8, 0xff], name: "JPEG image" },
  { bytes: [0x89, 0x50, 0x4e, 0x47], name: "PNG image" },
  { bytes: [0x47, 0x49, 0x46, 0x38], name: "GIF image" },
  { bytes: [0x52, 0x61, 0x72, 0x21], name: "RAR archive" },
  { bytes: [0x1f, 0x8b], name: "gzip compressed data" },
  { bytes: [0x53, 0x51, 0x4c, 0x69], name: "SQLite database" },
  { bytes: [0x37, 0x7a, 0xbc, 0xaf], name: "7-Zip archive" },
];

export function magic(bytes: number[]): string {
  const hit = SIGNATURES.find((s) => s.bytes.every((b, i) => bytes[i] === b));
  return hit ? hit.name : "unknown signature";
}

export function rot13(text: string): string {
  return text.replace(/[a-z]/gi, (c) => {
    const base = c <= "Z" ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}
function fmt(d: Date, offsetMin: number, label: string): string {
  const t = new Date(d.getTime() + offsetMin * 60000);
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())} ${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}:${pad(t.getUTCSeconds())}  ${label}`;
}

/** unix seconds <-> ISO. Returns rows or null when the input is unreadable. */
export function epochConvert(input: string): string[] | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  let date: Date;
  if (/^\d{9,11}$/.test(trimmed)) date = new Date(Number(trimmed) * 1000);
  else if (/^\d{12,13}$/.test(trimmed)) date = new Date(Number(trimmed));
  else {
    const parsed = Date.parse(trimmed.includes("T") || /z$/i.test(trimmed) ? trimmed : `${trimmed.replace(" ", "T")}Z`);
    if (Number.isNaN(parsed)) return null;
    date = new Date(parsed);
  }
  if (Number.isNaN(date.getTime())) return null;
  return [
    fmt(date, 0, "UTC"),
    fmt(date, 330, "IST (UTC+05:30)"),
    `unix  ${Math.floor(date.getTime() / 1000)}`,
  ];
}
