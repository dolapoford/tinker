import { TinkerLogo } from "./TinkerLogo";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50  bg-transparent backdrop-blur-[3px]">
      <div className="max-w-7xl mx-auto px-6 h-15 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TinkerLogo />
        </div>
        <div className="hidden md:flex items-center gap-12 text-sm font-medium tracking-widest text-white/80">
          {/* <a className="hover:text-primary transition-colors" href="#">
            CONNECT
          </a>
          <a className="hover:text-primary transition-colors" href="#">
            ANALYZE
          </a>
          <a className="hover:text-primary transition-colors" href="#">
            PROTECT
          </a> */}
          <button className="bg-primary text-white px-6 py-2 rounded-sm font-bold tracking-tighter hover:bg-primary/90 transition-all">
            JOIN BETA
          </button>
        </div>
      </div>
    </nav>
  );
}
