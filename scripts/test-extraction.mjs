// Day-1 extraction test: runs pdf-parse over the real SBD PDFs in data/pdfs
// and reports page counts, text volume, and likely scanned (image-only) pages.
// Usage: npm run extract:test
import fs from "fs";
import path from "path";
// Import the lib directly: pdf-parse 1.1.1 index.js runs a debug self-test
// when loaded from ESM (module.parent is undefined), so bypass it.
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse/lib/pdf-parse.js");

const manifest = JSON.parse(fs.readFileSync("data/pdfs/manifest.json", "utf8"));
const results = [];

for (const entry of manifest) {
  const file = path.join("data/pdfs", entry.file);
  const buffer = fs.readFileSync(file);
  const pages = [];
  const options = {
    pagerender(pageData) {
      return pageData.getTextContent().then((tc) => {
        let text = "";
        for (const item of tc.items) text += (item.str || "") + " ";
        pages.push(text);
        return text;
      });
    },
  };
  let data;
  try {
    data = await pdf(buffer, options);
  } catch (err) {
    results.push({ ...entry, ok: false, error: String(err) });
    console.log(`FAIL ${entry.file}: ${err}`);
    continue;
  }
  const perPage = pages.map((t) => t.trim().length);
  const scannedPages = perPage.filter((n) => n < 100).length;
  const text = data.text || "";
  const lower = text.toLowerCase();
  const terms = {
    bid_submission_deadline: /bid submission|submission of bids|deadline for submission/i.test(text),
    bid_security: /bid security/i.test(text),
    turnover: /turnover|annual turnover/i.test(text),
    experience: /experience|similar work|similar nature/i.test(text),
    equipment: /equipment/i.test(text),
    eligibility: /eligib/i.test(text),
    joint_venture: /joint venture/i.test(text),
    nepali_text: /[\u0900-\u097F]/.test(text),
  };
  const ratio = perPage.length ? scannedPages / perPage.length : 1;
  const verdict =
    scannedPages === 0
      ? "clean"
      : ratio <= 0.1
        ? "mostly text"
        : ratio > 0.5
          ? "mostly scanned"
          : "partly scanned";
  const row = {
    ...entry,
    ok: true,
    pages: data.numpages,
    chars: text.length,
    chars_per_page_median: perPage.slice().sort((a, b) => a - b)[Math.floor(perPage.length / 2)] ?? 0,
    low_text_pages: scannedPages,
    verdict,
    terms,
  };
  results.push(row);
  console.log(
    `${verdict.toUpperCase().padEnd(15)} ${entry.file}  pages=${data.numpages} chars=${text.length} lowTextPages=${scannedPages}`
  );
}

fs.writeFileSync("data/extraction-test.json", JSON.stringify({ tested_at: new Date().toISOString(), parser: "pdf-parse 1.1.1", results }, null, 2));
const extractable = results.filter((r) => r.verdict === "clean" || r.verdict === "mostly text").length;
const scanned = results.length - extractable;
console.log(`\nSummary: ${extractable} extract text well, ${scanned} need OCR, out of ${results.length} PDFs.`);
