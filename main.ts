import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `After-Wok Reset — mahogany teakwood kitchen candle (inspired-by, my own blend)
Its job: erase last night's garlic-and-chili oil from the room, not perfume over it — dark woods first, frosted lavender last.

One 300 ml amber jar, 80 mm wide. 220 g coconut-soy wax (70/30) + 22 g fragrance at 10% load: 8 g mahogany, 7 g black teakwood, 4 g dark oak, 3 g lavender. One crackling wooden wick, 13 mm wide, in a metal sustainer.

1. Warm the jar to 40°C; fix the wick dead-centre, kept vertical by a clothespin bridge.
2. Melt wax in a bain-marie to 80°C; never pass 85°C or the woods turn ashy.
3. Cool to 68°C, stir in all fragrance for 90 seconds, scraping the jug walls.
4. Pour at 60°C in one slow spiral (242 g total); tap the jar 10 times to release bubbles. Set 24 hours untouched.
5. Trim wood to 3 mm above the wax. Cure 7 days; first burn 2 hours, out to the glass edge.

Use: light 20 minutes after cooking, burn 1–3 hours. Never unattended, draft-free, stop at 10 mm wax.`;

/* 220 g wax + 22 g fragrance = 10% load, 242 g total fill for the 300 ml jar. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
