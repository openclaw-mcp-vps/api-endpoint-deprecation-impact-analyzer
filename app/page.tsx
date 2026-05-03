export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Analyze the Blast Radius of<br />
          <span className="text-[#58a6ff]">API Deprecations</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Connect your GitHub/GitLab repos and API gateway logs. Instantly see which deprecated endpoints are still in use, who's calling them, and how hard they are to migrate.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Access — $16/mo
        </a>
        <p className="text-[#8b949e] text-xs mt-3">Cancel anytime. Instant access after payment.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { title: "Static Code Analysis", desc: "Scans repos for deprecated endpoint calls across all languages and frameworks." },
          { title: "Log Pattern Detection", desc: "Parses API gateway logs to surface real traffic hitting sunset routes." },
          { title: "Migration Effort Score", desc: "Ranks each deprecated endpoint by call volume, repo count, and complexity." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-2 text-sm">{f.title}</h3>
            <p className="text-[#8b949e] text-xs leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$16</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            {[
              "Unlimited repo scans",
              "API gateway log ingestion",
              "Impact reports with effort scores",
              "GitHub & GitLab integration",
              "Email alerts on new deprecated usage",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg text-sm transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which API gateways and source hosts are supported?",
              a: "GitHub and GitLab for source scanning. AWS API Gateway, Kong, and raw NGINX/CloudFront access logs for traffic analysis."
            },
            {
              q: "How is migration effort estimated?",
              a: "We combine call frequency from logs, number of affected repos, lines of code referencing the endpoint, and whether a replacement endpoint exists."
            },
            {
              q: "Is my source code stored on your servers?",
              a: "No. Analysis runs ephemerally using short-lived OAuth tokens. We store only the resulting impact report metadata, never raw source files."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold text-sm mb-2">{item.q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} API Deprecation Impact Analyzer. All rights reserved.
      </footer>
    </main>
  )
}
