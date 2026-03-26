const steps = [
  {
    icon: "link",
    title: "Connect",
    description:
      "Seamless integration with your existing IoT ecosystem without heavy agents or proprietary hardware.",
  },
  {
    icon: "analytics",
    title: "Analyze",
    description:
      "AI-driven vector analysis to identify vulnerabilities and shadow devices in real-time across your fabric.",
  },
  {
    icon: "shield_locked",
    title: "Protect",
    description:
      "Automated enforcement of Zero Trust policies across all endpoints with one-click remediation protocols.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h4 className="text-primary text-xs font-bold tracking-[0.4em] uppercase mb-4">
            How It Works
          </h4>
          <h2 className="text-4xl font-bold tracking-tight">ENGINEERED PRECISION</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step) => (
            <div key={step.title} className="group">
              <div className="mb-6 text-primary">
                <span className="material-symbols-outlined text-4xl">{step.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors">
                {step.title}
              </h3>
              <p className="text-white/40 leading-relaxed font-light">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
