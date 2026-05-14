import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

import { createSeedStore } from "@/lib/db/seed";
import type { AuditLog, Store } from "@/lib/types";
import { nowIso } from "@/lib/utils";

const storePath = path.join(process.cwd(), "data", "store.json");

async function ensureStoreFile() {
  try {
    await fs.access(storePath);
  } catch {
    await fs.mkdir(path.dirname(storePath), { recursive: true });
    await writeStore(createSeedStore());
  }
}

export async function readStore(): Promise<Store> {
  await ensureStoreFile();
  const raw = await fs.readFile(storePath, "utf8");
  return JSON.parse(raw) as Store;
}

export async function writeStore(store: Store) {
  await fs.mkdir(path.dirname(storePath), { recursive: true });
  await fs.writeFile(storePath, `${JSON.stringify(store, null, 2)}\n`, "utf8");
}

export async function mutateStore<T>(
  mutator: (store: Store) => T | Promise<T>,
): Promise<T> {
  const store = await readStore();
  const result = await mutator(store);
  await writeStore(store);
  return result;
}

export function createAuditLog(input: Omit<AuditLog, "id" | "createdAt">) {
  return {
    id: randomUUID(),
    createdAt: nowIso(),
    ...input,
  };
}

export function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
