import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "In Indonesia, you swim off a quiet Lombok cove over coral, then eat five-dollar snapper grilled over coconut husks with lime and smoky sambal while the warm tide brushes your ankles.";

const trimmed = ENTRY_LINE.trim();
if (trimmed.length < 1 || trimmed.length > 280 || trimmed.includes("\n")) {
  throw new Error(`Invalid entry length or format: ${trimmed.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), trimmed, "utf8");
