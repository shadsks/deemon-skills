import React from "react";

// Cleaned counterpart after applying deemons-vs-vibes rules.
// Run `npm run benchmark` from the repo root to verify 0 findings.
export default function AfterCleanPage() {
  return (
    <html lang="en">
      <head>
        <title>Invoice Ledger | Meridian</title>
        <link rel="icon" href="/brand/meridian-mark.svg" />
        <meta property="og:title" content="Meridian Invoice Ledger" />
        <meta
          property="og:description"
          content="Reconcile vendor invoices against purchase orders in one table."
        />
      </head>
      <body style={{ backgroundColor: "#FFFFFF", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <main className="min-h-[100svh] max-w-5xl mx-auto px-6 py-16 text-left">
          <h1 className="text-4xl font-semibold tracking-tight text-neutral-950 max-w-2xl">
            Match vendor invoices to purchase orders without spreadsheet exports
          </h1>

          <p className="mt-4 text-base text-neutral-700 max-w-xl leading-relaxed">
            Upload a PDF or forward billing emails. Meridian extracts line items, flags price
            variances over 2%, and queues approved bills for QuickBooks sync.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <a
              href="/signup"
              className="px-5 py-2.5 rounded-lg bg-neutral-950 text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
            >
              Start 14-day trial
            </a>
            <a
              href="/docs/reconciliation"
              className="px-4 py-2.5 rounded-lg text-sm font-medium text-neutral-800 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
            >
              Read reconciliation docs
            </a>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            <article className="p-5 rounded-xl border border-neutral-200 bg-neutral-50">
              <h2 className="text-base font-semibold text-neutral-950">Line-item diffing</h2>
              <p className="text-sm text-neutral-700 mt-2">
                Compares unit prices and quantities against the original purchase order before payout.
              </p>
            </article>
            <article className="p-5 rounded-xl border border-neutral-200 bg-neutral-50">
              <h2 className="text-base font-semibold text-neutral-950">Approval routing</h2>
              <p className="text-sm text-neutral-700 mt-2">
                Routes bills over $5,000 to department leads with full audit timestamps.
              </p>
            </article>
            <article className="p-5 rounded-xl border border-neutral-200 bg-neutral-50">
              <h2 className="text-base font-semibold text-neutral-950">Direct ledger sync</h2>
              <p className="text-sm text-neutral-700 mt-2">
                Writes coded journal entries to QuickBooks Online and Xero with duplicate checks.
              </p>
            </article>
          </section>

          <footer className="mt-16 pt-6 border-t border-neutral-200 flex gap-6 text-sm text-neutral-600">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </footer>
        </main>
      </body>
    </html>
  );
}
