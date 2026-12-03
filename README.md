# BidSense Nepal

AI tender intelligence for Nepal. It reads Nepal public tender documents
(PPMO Standard Bidding Documents from bolpatra.gov.np), extracts deadlines,
experience, turnover, equipment and licence requirements, and gives a
requirement-by-requirement eligibility verdict (confirmed / potential /
unknown) with page-level citations.

Public tender data only. No payments, no user secrets, no private financial
data. Not a chatbot.

## Status: Day 1, Dec 3, 2026

Live now: this landing page, with real tender notices pulled from the public
e-GP API. Tested today: text extraction on 5 real bidding documents (see
below). Not built yet: the eligibility verdict engine, document upload,
company profiles and accounts.

## The plan (Dec 3 to Dec 16, 2026)

Week 1: foundation, real tender data, PDF extraction and OCR with page
numbers, embeddings and hybrid search, structured extraction, eligibility
agent, end-to-end workflow.

Week 2: dashboard, public SEO pages (/tenders/nepal, /tenders/it,
/tenders/construction), bid-prep checklists, evals, polish and deploy,
validation with 5 real contractor or supplier users, 3-minute hackathon demo.

Deliberately excluded in 2 weeks: bid submission, payment processing, bank
integrations, private document vault.

Stack: Next.js + TypeScript, Vercel, Supabase PostgreSQL + pgvector (free
tier), Gemini API free tier for structured extraction. No API keys are in
this repo. Supabase and Gemini setup are separate steps, done with the
owner's own accounts.

## Data sources

All tender data comes from the public e-GP portal of the Public Procurement
Monitoring Office, Nepal:

- Tender list API: `https://bolpatra.gov.np/api/v1/tenders`
- Tender summary API: `https://bolpatra.gov.np/api/v1/tenders/summary`
- Tender detail API: `https://bolpatra.gov.np/api/v1/tenders/{id}`
- Public portal: `https://bolpatra.gov.np/projects`

On Dec 3, 2026 the portal listed 2,535 open tenders and 2,691 total.
`data/tenders-seed.json` holds 60 live notices (pages 1 to 3 of the API),
with title, office, reference, category, method, location, deadline and link
for each. `data/pdfs/manifest.json` lists the downloaded bidding documents.

## Extraction test, Dec 3, 2026

Ran `npm run extract:test` (pdf-parse 1.1.1) over 5 real SBD PDFs
downloaded from the e-GP API. A page counts as low-text when under 100
characters of extractable text, which usually means it is a scanned image.

| File | Tender | Pages | Characters | Low-text pages | Verdict |
| --- | --- | --- | --- | --- | --- |
| ff372afe-works.pdf | Dept. of Archaeology, conservation work, Nuwakot | 105 | 257,515 | 5 | Mostly text |
| 026c9e9e-goods.pdf | Rupa Rural Municipality, agricultural equipment | 100 | 200 | 100 | Mostly scanned, image only |
| 9dd48199-goods.pdf | Budhanilkantha Nagar Aspatal, X-ray system | 138 | 271,370 | 2 | Mostly text |
| e392ae76-works.pdf | Infrastructure Development Office Ilam, Lama Griha building | 121 | 412,144 | 6 | Mostly text, Nepali content |
| 0402a8bc-goods.pdf | Kathmandu Metropolitan City, GPON switch | 108 | 217,941 | 6 | Mostly text |

Result: 4 of 5 documents extract text well (over 94 percent of pages with
text in each). 1 of 5 (Rupa Rural Municipality) is image only and needs OCR
before any requirement can be read from it.

Key eligibility terms (deadline, bid security, turnover, experience,
equipment, eligibility, joint venture) were found in the extracted text of 3
of the 5 documents. The Ilam document is Nepali dominant, so the English
terms do not match there even though the text extracts. The Rupa document
has no extractable terms at all.

Full per-document results: `data/extraction-test.json`.

## Eval starter

`data/eval-starter.json` has 10 questions drawn from the downloaded PDFs,
each with the expected answer and the source page where known. Question 10
tests unknown-field handling: the correct answer is that the deadline cannot
be read from text extraction, because the document is image only.

The full eval target for the project is 50 manually labelled tender
documents: 95 percent deadline, entity and citation accuracy, 90 percent
financial requirement accuracy and experience recall, under 5 percent
unsupported claims, 95 percent unknown-field handling.

## Run it

```bash
npm install
npm run dev
npm run build
npm run extract:test
```

## Notes and limits

- Vercel Hobby is non-commercial personal use only. Budget for Pro or
  another host before any paid launch.
- The e-GP portal has no official public API documentation. The endpoints
  above were found by reading the portal's own JavaScript bundle. Validate
  that fetching public notices is acceptable before building daily ingestion.
- Pricing is a hypothesis, not verified willingness to pay: free 2
  documents a month, NPR 499 / 999 / 1,999 per month. Interview 5
  contractors or suppliers before locking it.
- BidSense Nepal is the working title. Check it before launch (domains,
  GitHub, trademark). Rename later if it collides.
