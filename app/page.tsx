export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Stripe Account Reinstatement
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Get Your Stripe Account
          <span className="text-[#58a6ff]"> Reinstated</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Stripe suspended your account? We provide proven appeal templates, document checklists, and step-by-step guidance to help SaaS founders and e-commerce businesses get back online fast.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors duration-200"
        >
          Start Your Appeal — $199/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. Instant access after payment.</p>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, Transparent Pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 max-w-md mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xl font-bold text-white">Pro Plan</span>
            <span className="bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-2 py-1 rounded">MOST POPULAR</span>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-bold text-white">$199</span>
            <span className="text-[#8b949e]">/month</span>
          </div>
          <ul className="space-y-3 mb-8">
            {[
              "10+ proven appeal letter templates",
              "Document upload & checklist tool",
              "Step-by-step reinstatement guide",
              "Email scripts for Stripe support",
              "Priority email support",
              "Unlimited appeal revisions"
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold mt-0.5">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors duration-200"
          >
            Get Instant Access
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How quickly can I access the templates after subscribing?",
              a: "Immediately. After payment via Lemon Squeezy, you receive instant access to all templates, guides, and the document checklist tool."
            },
            {
              q: "Does this guarantee my Stripe account will be reinstated?",
              a: "We provide the best-practice templates and guidance used by hundreds of successful appeals, but final decisions rest with Stripe. Our materials significantly improve your chances."
            },
            {
              q: "What if my appeal is denied — can I try again?",
              a: "Yes. Your subscription includes unlimited appeal revisions and updated templates so you can resubmit with a stronger case."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>&copy; {new Date().getFullYear()} Stripe Appeal Pro. Not affiliated with Stripe, Inc.</p>
      </footer>
    </main>
  );
}
