import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { allowLocalDataStore } from "@/lib/runtime";

const filePath = path.join(process.cwd(), "data", "admin-sessions.json");

type SessionRow = { sid: string; exp: number };
type SessionFile = { sessions: SessionRow[] };

let chain = Promise.resolve();

function enqueue<T>(job: () => Promise<T>) {
  const next = chain.then(job, job);
  chain = next.then(
    () => undefined,
    () => undefined,
  );
  return next;
}

async function readFileSessions(): Promise<SessionRow[]> {
  try {
    const raw = JSON.parse(await readFile(filePath, "utf8")) as SessionFile;
    const now = Date.now();
    if (!Array.isArray(raw.sessions)) return [];
    return raw.sessions.filter(
      (row) => row && typeof row.sid === "string" && typeof row.exp === "number" && row.exp > now,
    );
  } catch {
    return [];
  }
}

async function writeSessions(sessions: SessionRow[]) {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, JSON.stringify({ sessions }), "utf8");
}

/** One live admin session. A new login replaces any copied cookie. */
export async function replaceAdminSession(sid: string, exp: number) {
  if (!allowLocalDataStore()) return;
  await enqueue(() => writeSessions([{ sid, exp }]));
}

export async function adminSessionActive(sid: string) {
  if (!allowLocalDataStore()) return true;
  const sessions = await enqueue(readFileSessions);
  return sessions.some((row) => row.sid === sid);
}

export async function revokeAllAdminSessions() {
  if (!allowLocalDataStore()) return;
  await enqueue(() => writeSessions([]));
}
