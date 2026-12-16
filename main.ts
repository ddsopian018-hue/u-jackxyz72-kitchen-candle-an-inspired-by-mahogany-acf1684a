import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Frostline Mahogany — an inspired-by kitchen candle
My original blend from the public notes only — rich mahogany, black teakwood, dark oak, frosted lavender.

Makes one 250 ml jar (75 mm across). Weigh 200 g soy container wax and 18 g fragrance (9% load): 7 g mahogany oil, 5 g black teakwood oil, 4 g dark oak oil, 2 g lavender oil. Wick: one tabbed ECO-10 cotton wick.

1. Glue-dot the wick dead-centre in the clean jar; hold it upright with a clothespin across the rim.
2. Melt wax in a heatproof jug in a pan of simmering water (never direct heat) to 75°C.
3. Off heat, cool to 65°C, add all 18 g fragrance, stir slowly 2 minutes so it binds.
4. At 57–60°C pour slowly into the jar (218 g total), re-centre wick, leave undisturbed 24 hours.
5. Trim wick to 5 mm. Cure 10–14 days before lighting; soy needs it for throw.

Safety: burn on a heatproof surface away from drafts, never unattended, max 4 hours; stop with 10 mm wax left.`;

/* 200 g wax + 18 g fragrance = 9% load, 218 g total fill for the 250 ml jar. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
