import Link from "next/link";
import seed from "../data/tenders-seed.json";

type Tender = {
  id: string;
  reference: string;
  title: string;
  office_name: string;
  category_name: string;
  method: string;
  location: string;
  deadline: string;
  url: string;
};

const tenders = seed.tenders as Tender[];

function formatDeadline(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Kathmandu",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

const shown = tenders.slice(0, 12);

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased">
      <header className="border-b border-zinc-200">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-lg font-bold tracking-tight">
            BidSense <span className="text-amber-600">Nepal</span>
          </span>
          <span className="rounded-full border border-amber-600/40 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
            Early build, Day 1
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        <section className="py-16 sm:py-20">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Know if you can win a tender before you spend a week on the bid.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600">
            BidSense Nepal reads Nepal public tender documents, pulls out every
            deadline, experience, turnover, equipment and licence requirement,
            and gives you a requirement by requirement verdict, with the page
            each fact came from. So you stop guessing and stop wasting bids.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            The documents are public, from the PPMO e-GP portal at
            bolpatra.gov.np. The verdict engine is being built now. This page
            is the Day 1 build, with real live tender data below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#tenders"
              className="rounded-lg bg-amber-600 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-700"
            >
              See live tenders
            </a>
            <a
              href="#how"
              className="rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
            >
              How the verdict works
            </a>
          </div>
        </section>

        <section id="how" className="border-t border-zinc-200 py-14">
          <h2 className="text-2xl font-bold tracking-tight">
            How the eligibility verdict works
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 p-6">
              <p className="text-sm font-semibold text-amber-700">Step 1</p>
              <h3 className="mt-2 font-semibold">We read the document</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                The full Standard Bidding Document is parsed page by page,
                including scanned pages through OCR where the text is an image.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 p-6">
              <p className="text-sm font-semibold text-amber-700">Step 2</p>
              <h3 className="mt-2 font-semibold">We extract each requirement</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Deadlines, turnover, experience, equipment, licences and bid
                security are pulled out as structured facts, each with the
                exact page it came from.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 p-6">
              <p className="text-sm font-semibold text-amber-700">Step 3</p>
              <h3 className="mt-2 font-semibold">You get a verdict</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Every requirement is marked against your company profile, so
                you see at a glance what you meet and what needs work.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-emerald-50 p-5">
              <p className="font-semibold text-emerald-800">Confirmed</p>
              <p className="mt-1 text-sm leading-relaxed text-emerald-900/80">
                Your profile meets the requirement, and the document says so
                on a cited page.
              </p>
            </div>
            <div className="rounded-xl bg-amber-50 p-5">
              <p className="font-semibold text-amber-800">Potential</p>
              <p className="mt-1 text-sm leading-relaxed text-amber-900/80">
                You may meet it, but something is unclear, like a joint
                venture or a missing document.
              </p>
            </div>
            <div className="rounded-xl bg-zinc-100 p-5">
              <p className="font-semibold text-zinc-800">Unknown</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                The document does not state it clearly, or the page is a
                scanned image we could not read. We say so instead of
                guessing.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-200 py-14">
          <h2 className="text-2xl font-bold tracking-tight">Who it is for</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold">Small construction contractors</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                A missed deadline or a wrongly judged bid costs real money.
                Check eligibility in minutes instead of reading a 100 page
                document by hand.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">IT companies and equipment suppliers</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                Goods tenders list exact turnover, experience and warranty
                terms. See them up front, with the source page, before you
                commit a team to the bid.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Consulting firms</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                Track many tenders at once and keep a cited record of why each
                one was a go or a no go.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">First time bidders</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                The document tells you what to prepare. BidSense turns it into
                a checklist you can actually follow.
              </p>
            </div>
          </div>
        </section>

        <section id="tenders" className="border-t border-zinc-200 py-14">
          <h2 className="text-2xl font-bold tracking-tight">
            Live tenders from bolpatra.gov.np
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
            {seed.count} notices in this seed list, pulled on Dec 3, 2026 from
            the public e-GP API. The portal listed 2,535 open tenders the same
            day. Deadlines below are in Nepal time. Showing the first 12.
          </p>
          <div className="mt-8 overflow-x-auto rounded-xl border border-zinc-200">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Tender</th>
                  <th className="px-4 py-3 font-medium">Office</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Deadline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {shown.map((t) => (
                  <tr key={t.id} className="hover:bg-zinc-50">
                    <td className="px-4 py-3">
                      <Link
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-amber-600"
                      >
                        {t.title}
                      </Link>
                      <p className="mt-1 text-xs text-zinc-500">
                        {t.reference} | {t.location}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-zinc-600">{t.office_name}</td>
                    <td className="px-4 py-3 text-zinc-600">
                      {t.category_name} ({t.method})
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-600">
                      {formatDeadline(t.deadline)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-zinc-600">
            Source:{" "}
            <Link
              href="https://bolpatra.gov.np/projects"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-zinc-300 underline-offset-2 hover:decoration-amber-600"
            >
              bolpatra.gov.np/projects
            </Link>
            , the public e-GP portal of the Public Procurement Monitoring
            Office, Nepal. Full seed data is in the repository at{" "}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">
              data/tenders-seed.json
            </code>
            .
          </p>
        </section>

        <section className="border-t border-zinc-200 py-14">
          <h2 className="text-2xl font-bold tracking-tight">
            Honest status, Dec 3, 2026
          </h2>
          <ul className="mt-6 space-y-3 text-sm leading-relaxed text-zinc-600">
            <li>
              Live now: this page, with real tender notices pulled from the
              public e-GP API.
            </li>
            <li>
              Tested today: text extraction on 5 real bidding documents. 4
              extract text well, 1 is image only and needs OCR. Results are in
              the repository README.
            </li>
            <li>
              Not built yet: the eligibility verdict engine, document upload,
              company profiles and accounts. Those come over the next two
              weeks.
            </li>
            <li>
              No payments, no accounts, no data collection on this page. The
              tenders shown are public notices.
            </li>
          </ul>
        </section>
      </main>

      <footer className="border-t border-zinc-200">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <span>BidSense Nepal. Built in Kathmandu.</span>
          <span>
            Tender data: Public Procurement Monitoring Office, Nepal
            (bolpatra.gov.np).
          </span>
        </div>
      </footer>
    </div>
  );
}
