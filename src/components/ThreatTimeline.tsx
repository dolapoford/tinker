const stats = [
  { value: "48.2k", label: "Threats Blocked", highlight: true },
  { value: "0.4ms", label: "Latency", highlight: false },
  { value: "99.9%", label: "Uptime", highlight: false },
  { value: "1.2M", label: "IoT Endpoints", highlight: false },
];

const timeLabels = ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"];

export function ThreatTimeline() {
  return (
    <section className="py-24 bg-zinc-950/50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">
            Real-time Vector Analysis
          </h2>
          <p className="text-white/30 mt-2 text-sm uppercase tracking-widest">
            Global Threat Neutralization Matrix
          </p>
        </div>

        {/* Chart */}
        <div className="relative h-64 w-full flex items-end justify-between px-4">
          <svg
            className="absolute inset-0 w-full h-full px-4"
            preserveAspectRatio="none"
            viewBox="0 0 1000 200"
          >
            <defs>
              <linearGradient id="lineGradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#F1C40F" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#F1C40F" stopOpacity="1" />
                <stop offset="100%" stopColor="#F1C40F" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              d="M0 150 Q 125 100 250 160 T 500 80 T 750 140 T 1000 60"
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="2"
            />
            <circle cx="500" cy="80" fill="#F1C40F" r="4">
              <animate
                attributeName="r"
                dur="2s"
                repeatCount="indefinite"
                values="4;7;4"
              />
            </circle>
          </svg>

          {/* Timeline Labels */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] text-white/20 uppercase tracking-[0.2em] pt-4">
            {timeLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mt-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className={`text-2xl font-bold tracking-tighter ${
                  stat.highlight ? "text-primary" : ""
                }`}
              >
                {stat.value}
              </p>
              <p className="text-[10px] uppercase tracking-widest text-white/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
