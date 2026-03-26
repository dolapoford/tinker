const features = [
  {
    title: "Agentless Discovery",
    description:
      "Passive network monitoring that identifies every connected device without installing software on the endpoint.",
  },
  {
    title: "Zero Trust Architecture",
    description:
      "Assume breach. Every request is verified, regardless of origin, ensuring lateral movement is impossible.",
  },
  {
    title: "Shadow IT Detection",
    description:
      "Instant alerts for unauthorized device connections or rogue access points within your perimeter.",
  },
];

export function FeatureCards() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="border border-white/10 p-8 rounded-lg transition-all duration-300 glow-hover group"
            >
              <h3 className="text-lg font-bold mb-4 tracking-tight uppercase text-white/80 group-hover:text-white">
                {feature.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
