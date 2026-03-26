import { TinkerLogo } from "./TinkerLogo";

const footerLinks = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Security", href: "#" },
  { label: "Twitter", href: "#" },
];

export function Footer() {
  return (
    <footer className="py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-5xl font-bold tracking-tighter mb-6 uppercase">
          Join the Vanguard
        </h2>
        <p className="text-white/40 mb-12 text-lg font-light leading-relaxed">
          TINKER is currently in private beta for enterprise partners.
          <br />
          Secure your spot in the next deployment cycle.
        </p>

        {/* Email Form */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <input
            className="w-full max-w-sm bg-zinc-900 border border-zinc-800 focus:border-primary focus:ring-1 focus:ring-primary text-sm tracking-widest px-6 py-4 rounded-sm transition-all outline-none"
            placeholder="ENTER YOUR WORK EMAIL"
            type="email"
          />
          <button className="w-full sm:w-auto bg-white text-black px-10 py-4 font-bold tracking-tighter hover:bg-primary hover:text-white transition-all uppercase rounded-sm">
            Register
          </button>
        </div>

        {/* Footer Bottom */}
        <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50 grayscale">
            <TinkerLogo className="size-25 text-white" />
           
          </div>
          <div className="flex gap-10 text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                className="hover:text-white transition-colors"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
