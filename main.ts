import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One formula that gives back the manual filter-and-copy hour: every
// item a customer ordered, deduplicated, in a single cell.
const entry = `THE FORMULA (in B2, fill down; Google Sheets and Excel):
=IFERROR(TEXTJOIN(", ",TRUE,UNIQUE(FILTER(Orders!$B:$B,Orders!$A:$A=$A2))),"—")

EXAMPLE — sheet "Orders" (A=customer, B=item):
Ana | pen
Ana | ink
Bo  | pen
Ana | pen
With A2 = Ana, B2 returns: pen, ink
(Bo returns: pen. The duplicate "pen" appears once.)

WHEN TO USE IT: one row per customer, but you need everything they ordered in a single cell — for an email, packing label, or summary — instead of filtering Orders and copying items by hand, customer after customer.

ERROR CHECKLIST:
• No match shows "—", not an error: IFERROR catches FILTER's no-result error.
• "Ana " (trailing space) never matches "Ana": TRIM imported names first.
• An ID stored as text ("1042") won't match the number 1042: keep one type.
• Whole-column ranges slow down past ~50k rows: cap them (Orders!$B$2:$B$5000).
• Items keep first-seen order: wrap UNIQUE(...) in SORT(...) for A–Z.
`;

// Gate guard: the entry text must stay within 1-1000 characters.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} characters, outside 1-1000`);
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
