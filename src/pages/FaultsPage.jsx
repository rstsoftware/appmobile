const FaultsPage = () => {
  return (
    <div className="mt-4 px-margin flex flex-col gap-6">
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-headline-md text-headline-md text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-error">warning</span>
            CRITICAL_FAULTS
          </h2>
          <span className="bg-error text-on-error px-2 py-0.5 text-label-mono font-label-mono">03_ACTIVE</span>
        </div>

        <div className="space-y-4">
          <div className="bg-[#1A1A1A] border border-[#2D2D2D] pixel-border-error p-4 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <span className="text-error font-label-mono text-label-mono">ERR_CORE_OVERLOAD_01</span>
              <span className="text-on-surface-variant text-label-mono text-[10px]">T-MINUS 04:22</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-error text-4xl">error</span>
              <div className="flex-1">
                <p className="font-body-lg text-body-lg text-primary uppercase font-bold tracking-tight">Mainframe Heat Spike</p>
                <p className="font-label-mono text-[10px] text-on-surface-variant opacity-70">SECTOR_G | GRID_REF: 0xF42A</p>
              </div>
              <button className="bg-error text-on-error px-3 py-2 font-label-mono text-label-mono active:translate-x-[1px] active:translate-y-[1px]">FIX</button>
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#2D2D2D] pixel-border-error p-4 flex flex-col gap-2 opacity-90">
            <div className="flex justify-between items-start">
              <span className="text-error font-label-mono text-label-mono">ERR_BUFFER_STRATEGY</span>
              <span className="text-on-surface-variant text-label-mono text-[10px]">T-MINUS 12:45</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-error text-4xl">emergency_home</span>
              <div className="flex-1">
                <p className="font-body-lg text-body-lg text-primary uppercase font-bold tracking-tight">Sub-Layer Leak</p>
                <p className="font-label-mono text-[10px] text-on-surface-variant opacity-70">SECTOR_A | GRID_REF: 0x992B</p>
              </div>
              <button className="bg-error text-on-error px-3 py-2 font-label-mono text-label-mono active:translate-x-[1px] active:translate-y-[1px]">FIX</button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-2">
        <div className="post-it p-4 shadow-md mx-4 mb-8 border-2 border-black">
          <div className="flex gap-2 items-start">
            <span className="material-symbols-outlined text-black">push_pin</span>
            <div>
              <p className="font-bold text-black uppercase tracking-tight text-xs underline">System Note</p>
              <p className="text-black font-body-md text-body-md mt-1 italic">Stock levels for high-speed fiber transceivers are critically low in Sector G.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-headline-md text-headline-md text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container">memory</span>
            ACTIVE_SERVICES
          </h2>
          <span className="bg-primary-container text-on-primary-container px-2 py-0.5 text-label-mono font-label-mono">STABLE</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1A1A1A] border border-primary-container p-3 pixel-border">
            <div className="flex justify-between items-center mb-2">
              <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>settings_input_component</span>
              <div className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></div>
            </div>
            <p className="font-label-mono text-[11px] text-primary-container">SYS_CORE</p>
            <p className="font-headline-md text-sm text-on-surface">Uptime: 99.9%</p>
          </div>
          <div className="bg-[#1A1A1A] border border-primary-container p-3 pixel-border">
            <div className="flex justify-between items-center mb-2">
              <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
              <div className="w-2 h-2 rounded-full bg-primary-container"></div>
            </div>
            <p className="font-label-mono text-[11px] text-primary-container">NET_MESH</p>
            <p className="font-headline-md text-sm text-on-surface">Links: 124</p>
          </div>
        </div>
      </section>

      <section className="mt-2 mb-8">
        <div className="bg-surface-container-high border border-[#2D2D2D] p-4">
          <div className="flex items-center gap-3 border-b border-[#2D2D2D] pb-3 mb-3">
            <span className="material-symbols-outlined text-[#00FF41]">analytics</span>
            <h3 className="font-headline-md text-lg text-on-surface uppercase">Live_Telemetry</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-label-mono text-xs opacity-60 uppercase">Power Consumption</span>
              <span className="font-label-mono text-primary-container">4.2 kW</span>
            </div>
            <div className="w-full bg-[#080808] h-2">
              <div className="bg-primary-container h-full" style={{ width: '65%' }}></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-label-mono text-xs opacity-60 uppercase">Bandwidth Saturation</span>
              <span className="font-label-mono text-secondary-container">821 Gb/s</span>
            </div>
            <div className="w-full bg-[#080808] h-2">
              <div className="bg-secondary-container h-full" style={{ width: '42%' }}></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FaultsPage;
