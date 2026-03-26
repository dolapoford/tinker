import { DeviceCard } from "./DeviceCard";

const avatars = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCdPauROV1OJO6f65VVR9xzah871_cvq9ZzF3RG3_gnPyUhktNjiDPWUnR3gswS_XL04lsb1xCmzgB4fjOjuQE_TJHvsE9Z6-GMAxKJEO3olTJcFFGNKZ5KqwLZQ6TmyMdXbs3NmPaa_ralj3uDAuvEMgn0nldlGvq8QNiVuAjwy-ENYAPYJVFKy8wp9265nGwKa9m0IYzoWQmFd_OAWHSKC7QEfMHw5qC3f9_2XRu3BHei7fssksmKV-u7hysBMmfj2QYB_co_FMI",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC3_9mX1b5qooF1gG2C4b9YV_W_lO06xYuy016yjvvmErFDKT_kHPTYT-qtjsf4nXXNK-m0wxbK24wmTxMXWAbcC7mZH76YmPLs9r5CRNLesIVKWY_u2ekai_vb_5fyotS2E7nwsfUVDUE_J1UyfC4Dia8tu2WXayQHJ0CTzk_Q93Fiz7tSWlE0sfWco4alURfI8wZQGztI358jdbfjvSKMad4vvdjKdZsbNcwES4bWfnO-10w60gG-fEBjird5tA7BxjPQN-5PdgE",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD29T0YDRzYIb_AM8BH7G9cOpmzYu6hzwdgJwfarBPxdaBv8xew_qO0IP2i3j5wYF8vhiiUoJR1HC9lKwnV6g7t-iCCSlefD3KORVHtedtpnUUeEm4C2ynSiisb6WdDppHFzQAMSYifJ7A2ReaEqW5S8Vav6NSLwssv0zy0vzaljA0DXHJZgMb4DKCWP9wr01-Vlda8mk4q_U1Y2PETXpwLY8jwd268kCgSQMdH-hfSzeqCjeJCsT-JHz13FpmKa0mWpn3YpQdWWPE",
];

export function HeroSection() {
  return (
    <main className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8">
          {/* Version Badge */}
          {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase">
              Version 3.0 Live
            </span>
          </div> */}

          {/* Headline */}
          <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter font-family-mono">
            SECURE THE <br />
            <span className="text-[#F1C40F]">UNSEEN.</span>
          </h1>

          {/* Description */}
          <p className="text-xl text-white/50 max-w-xl leading-relaxed font-light">
            Next-generation IoT management with agentless discovery and Zero Trust
            Architecture. Built for the modern technical vanguard.
          </p>

          {/* CTA & Avatars */}
          <div className="flex items-center gap-6 pt-4">
            <button className="bg-primary text-white px-10 py-4 rounded-sm font-bold text-lg tracking-tight hover:scale-105 transition-transform">
              Join Waitlist
            </button>
            <div className="flex -space-x-3">
              {avatars.map((avatar, index) => (
                <div
                  key={index}
                  className="size-10 rounded-full border-2 border-background-dark bg-cover"
                  style={{ backgroundImage: `url('${avatar}')` }}
                  aria-label={`User profile avatar ${index + 1}`}
                />
              ))}
              <div className="flex items-center justify-center size-10 rounded-full border-2 border-background-dark bg-zinc-900 text-[10px] font-bold">
                +2k
              </div>
            </div>
          </div>
        </div>

        {/* Device Card */}
        <DeviceCard />
      </div>
    </main>
  );
}
