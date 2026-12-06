import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lineBytes = readFileSync(new URL("./line.txt", import.meta.url));
const targetFolder = process.env.MAKEFUN_OUTPUT_DIR ?? ".";

mkdirSync(targetFolder, { recursive: true });
const textDestination = join(targetFolder, "entry.txt");
writeFileSync(textDestination, lineBytes, { mode: 0o644 });
// Set the final mode even when umask restricted creation or the file existed.
chmodSync(textDestination, 0o644);
process.stdout.write(lineBytes);
