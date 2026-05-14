import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "@/lib/db/schema";

let db: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDrizzleDb() {
  if (!process.env.DATABASE_URL) {
    return null;
  }

  if (!db) {
    const client = postgres(process.env.DATABASE_URL, {
      max: 1,
      prepare: false,
    });
    db = drizzle(client, { schema });
  }

  return db;
}
