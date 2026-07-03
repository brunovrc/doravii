import { promises as fs } from "fs";
import path from "path";

const WAITLIST_FILE = path.join(process.cwd(), "dados", "waitlist.local.json");

type WaitlistEntry = {
  email: string;
  createdAt: string;
};

/**
 * Fallback local pra desenvolvimento — Vercel é serverless/read-only,
 * então isso NÃO persiste em produção. Trocar por insert na tabela
 * `waitlist` do Supabase assim que a Fase C (auth/pagamento) estiver
 * configurada com as chaves reais.
 */
export async function saveWaitlistEntry(email: string): Promise<void> {
  let entries: WaitlistEntry[] = [];

  try {
    const raw = await fs.readFile(WAITLIST_FILE, "utf-8");
    entries = JSON.parse(raw);
  } catch {
    entries = [];
  }

  entries.push({ email, createdAt: new Date().toISOString() });

  await fs.mkdir(path.dirname(WAITLIST_FILE), { recursive: true });
  await fs.writeFile(WAITLIST_FILE, JSON.stringify(entries, null, 2));
}
