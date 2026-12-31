// Deliberately flawed fixture representing common AI-generated landing page defaults.
// Run `npm run benchmark` from the repo root to see detect.js score this file.
export default function BeforeSlopPage() {
  return (
    <html lang="en">
      <head>
        <title>Vite + React + TS</title>
        <link rel="icon" href="/vite.svg" />
        <meta property="og:title" content="Create Next App" />
      </head>
      <body style={{ backgroundColor: "#F4F1EA" }}>
        <main className="min-h-screen flex flex-col items-center text-center p-8">
          <span className="uppercase tracking-widest text-xs font-thin text-neutral-500">
            THE FUTURE OF WORKFLOWS
          </span>

          <h1 className="text-5xl font-bold mt-4">
            Fast. Simple. Effortless.
          </h1>

          <p className="mt-4 text-sm font-light max-w-xl text-neutral-600">
            It is not just a tool, it is a quiet revolution. Seamless, real, and built for
            next-generation teams who want +347% more clarity across every weekend导出 sprint.
          </p>

          <div className="mt-6 flex gap-4">
            <button type="button" className="px-6 py-3 rounded-full bg-purple-600 text-white">
              Get Started -&gt;
            </button>
            <button type="button" className="px-6 py-3 rounded-full border border-neutral-300">
              Learn More -&gt;
            </button>
            <button type="button" className="px-6 py-3 rounded-full border border-neutral-300">
              View Demo -&gt;
            </button>
          </div>

          <section className="grid grid-cols-3 gap-6 mt-12 w-full max-w-4xl">
            <div className="p-6 rounded-[36px] border-t-4 border-purple-500 bg-white">
              <h2 className="text-lg font-semibold">AI-Powered Insights</h2>
              <p className="text-xs font-thin mt-2">Unlock seamless productivity with zero friction.</p>
            </div>
            <div className="p-6 rounded-[36px] border-t-4 border-blue-500 bg-white">
              <h2 className="text-lg font-semibold">Built for Scale</h2>
              <p className="text-xs font-thin mt-2">Empowering your team to move faster than ever.</p>
            </div>
            <div className="p-6 rounded-[36px] border-t-4 border-emerald-500 bg-white">
              <h2 className="text-lg font-semibold">Enterprise Ready</h2>
              <p className="text-xs font-thin mt-2">Next-level security with effortless onboarding.</p>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
