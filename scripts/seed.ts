import { createSeedStore } from "@/lib/db/seed";
import { writeStore } from "@/lib/db/json-store";

async function main() {
  await writeStore(createSeedStore());
  console.log("Seeded local demo data at data/store.json");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
