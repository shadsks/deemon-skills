// Demo fixture for `npm run demo`: intentionally packed with Tier-1 and Tier-2 slop tells.
export function SlopLandingDemo() {
  return (
    <html lang="en">
      <head>
        <title>Create Next App</title>
      </head>
      <body>
        <section className="hero min-h-[100dvh]">
          <p className="text-sm font-light">
            Fast. Simple. Effortless. Built for your weekend导出 workflow.
          </p>
          <p>
            Ship faster with <span className="opacity-40">zero friction</span> today.
          </p>
          <div className="border-t-4 border-purple-500 rounded-[44px] p-6">
            <button>Get started →</button>
            <button>Learn more ↗</button>
          </div>
          <iframe src="https://calendly.com/your-handle/demo" title="Book" />
        </section>
        <footer>
          <form>
            <input type="email" placeholder="Email" />
          </form>
        </footer>
      </body>
    </html>
  );
}
