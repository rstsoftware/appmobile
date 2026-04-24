const DashboardPage = () => {
  return (
    <div className="p-margin relative">
      {/* Header Info */}
      <div className="mb-8 flex justify-between items-end">
        <div>
          <p className="font-label-mono text-label-mono text-primary-fixed mb-1 uppercase">Terminal Session 08-X</p>
          <h2 className="font-headline-md text-headline-md text-on-surface uppercase tracking-tight">Active Tasks</h2>
        </div>
        <div className="bg-surface-container-high border-2 border-[#2D2D2D] px-3 py-1 font-label-mono text-label-mono text-on-surface">
          SYS: STABLE
        </div>
      </div>

      {/* Digital Corkboard Area */}
      <div className="grid grid-cols-2 gap-gutter relative">
        {/* Sticky Note 1 */}
        <div className="bg-[#FFFF00] p-4 relative -rotate-2 pixel-border-yellow aspect-square flex flex-col justify-between">
          <div className="tape-effect"></div>
          <p className="text-black font-body-md font-semibold">Check server latency on Node 4</p>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-black/50 font-bold">10:42 AM</span>
            <span className="material-symbols-outlined text-black text-sm">push_pin</span>
          </div>
        </div>

        {/* Sticky Note 2 */}
        <div className="bg-primary-container p-4 relative rotate-3 pixel-border-yellow aspect-square flex flex-col justify-between">
          <div className="tape-effect"></div>
          <p className="text-on-primary-container font-body-md font-bold">Meeting at 3:00 PM with DevSecOps</p>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-on-primary-container/50 font-bold">URGENT</span>
            <span className="material-symbols-outlined text-on-primary-container text-sm">schedule</span>
          </div>
        </div>

        {/* Sticky Note 3 */}
        <div className="bg-secondary-container p-4 relative -rotate-1 pixel-border-yellow aspect-square flex flex-col justify-between">
          <div className="tape-effect"></div>
          <p className="text-on-secondary-container font-body-md font-medium">Update firewall rules for port 8080</p>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-on-secondary-container/50 font-bold">PENDING</span>
            <span className="material-symbols-outlined text-on-secondary-container text-sm">security</span>
          </div>
        </div>

        {/* Sticky Note 4 */}
        <div className="bg-tertiary-container p-4 relative rotate-2 pixel-border-yellow aspect-square flex flex-col justify-between">
          <div className="tape-effect"></div>
          <p className="text-on-tertiary-container font-body-md font-bold">Lunch break - grab protein bar</p>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-on-tertiary-container/50 font-bold">IDLE</span>
            <span className="material-symbols-outlined text-on-tertiary-container text-sm">restaurant</span>
          </div>
        </div>

        {/* Sticky Note 5 (Longer text) */}
        <div className="col-span-2 bg-[#FFFF00] p-4 relative rotate-1 pixel-border-yellow min-h-[120px] flex flex-col justify-between">
          <div className="tape-effect"></div>
          <p className="text-black font-body-md font-semibold italic">"The hardware is only as good as the meat-ware driving it." — Flux Quote of the Day</p>
          <div className="flex justify-between items-center mt-2">
            <span className="text-[10px] text-black/50 font-bold">DAILY SEED</span>
            <span className="material-symbols-outlined text-black text-sm">format_quote</span>
          </div>
        </div>
      </div>

      {/* System Status Visualization */}
      <div className="mt-8 border-2 border-primary-container/20 p-4 bg-surface-container-lowest">
        <h3 className="font-label-mono text-label-mono text-primary-container mb-4">BANDWIDTH_MONITOR</h3>
        <div className="h-32 flex items-end gap-1 px-2">
          <div className="bg-primary-container/30 w-full h-[40%]"></div>
          <div className="bg-primary-container/50 w-full h-[60%]"></div>
          <div className="bg-primary-container w-full h-[90%]"></div>
          <div className="bg-primary-container/40 w-full h-[50%]"></div>
          <div className="bg-primary-container/80 w-full h-[75%]"></div>
          <div className="bg-primary-container/20 w-full h-[30%]"></div>
          <div className="bg-primary-container/90 w-full h-[95%]"></div>
          <div className="bg-primary-container w-full h-[85%]"></div>
        </div>
      </div>

      {/* FAB: Add Note */}
      <button className="fixed bottom-24 right-5 bg-primary-container text-black font-['Space_Grotesk'] font-black px-6 py-4 border-2 border-black shadow-[4px_4px_0px_0px_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all uppercase flex items-center gap-2 z-40">
        <span className="material-symbols-outlined">add</span>
        <span>Add Note</span>
      </button>
    </div>
  );
};

export default DashboardPage;
