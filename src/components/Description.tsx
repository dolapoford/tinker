const Description = () => {
  return (
    <section className="py-10  bg-[#181D35]">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-center italic mb-6"><b className=" text-2xl font-light gradient-text">|</b> IoT Is the Biggest Blind Spot in Modern Networks</h2>
        <div className="flex items-center justify-between ">
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-bold  text-primary">70<b >%</b></h1>
            <p className="text-slate-400">of IoT devices have critical vulnerabilities</p>
          </div>

          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-bold  text-primary">5.4 <b className="capitalize">billion</b></h1>
            <p className="text-slate-400">IoT devices connected globally</p>
          </div>

          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-bold  text-primary">$4.45<b >M</b></h1>
            <p className="text-slate-400">average cost of a breach</p>
          </div>

          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-bold  text-primary">90<b>%</b></h1>
            <p className="text-slate-400">of organizations faced IoT-related attacks</p>
          </div>

          
        </div>
        {/* <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col max-w-lg">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              The Problem: <br />
              Unmanaged IoT Risks
            </h2>
            <div className="flex items-end gap-4 mb-8">
              <span className="text-6xl md:text-7xl font-black text-primary tracking-tighter">
                73%
              </span>
              <span className="text-xl md:text-2xl font-medium text-slate-400 pb-2">
                of networks have <br />
                unmanaged devices
              </span>
            </div>

            <p className="text-slate-400 leading-relaxed text-md mb-8 text-justify">
              Printers, cameras, smart thermostats—they are the invisible
              backdoor to your network. Legacy tools can't see them, and you
              can't secure what you can't see.
            </p>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-red-500">
                  cancel
                </span>
                No visibility into device metadata
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-red-500">
                  cancel
                </span>
                Impossible to patch manually
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="material-symbols-outlined text-red-500">
                  cancel
                </span>
                Lateral movement risks
              </li>
            </ul>
          </div>
          <div>Unmanaged</div>
        </div> */}
      </div>
    </section>
  );
};

export default Description;
