export function DeviceCard() {
  return (
    <div className="relative flex justify-center items-center">
      <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full"></div>
      <div className="relative w-full max-w-md border border-white/10 rounded-xl bg-zinc-900/40 backdrop-blur-xl p-8 glow-soft">
        <div className="flex justify-between items-start mb-12">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">
              Device Status
            </p>
            <h3 className="text-2xl font-bold">Industrial_Node_04</h3>
          </div>
          <span className="material-symbols-outlined text-primary scale-125">
            sensors
          </span>
        </div>
        <div className="space-y-6">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="flex justify-between text-sm">
            <span className="text-white/40">Encryption</span>
            <span className="text-green-400 font-mono tracking-tighter">
              AES-256 ACTIVE
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/40">Traffic Vector</span>
            <span className="text-white font-mono tracking-tighter">
              142.0.4.12 → 8.8.8.8
            </span>
          </div>
          <div className="pt-4">
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-2/3 shadow-[0_0_10px_#F1C40F]"></div>
            </div>
            <div className="flex justify-between mt-2 text-[10px] uppercase tracking-widest text-white/30">
              <span>Threat Probability</span>
              <span>0.002%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
