import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";

// The Microwave's Best Excuse — one line, in the appliance's own voice,
// for the day the heating stopped but the spinning never did.
const excuse =
  "I stopped cooking the day you reheated fish in me; consider the spinning my formal protest.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), excuse + "\n", "utf8");
