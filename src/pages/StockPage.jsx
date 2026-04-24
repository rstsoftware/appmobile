const StockPage = () => {
  return (
    <div className="p-margin space-y-gutter">
      <section className="flex flex-col gap-unit">
        <div className="flex justify-between items-end mb-unit">
          <h2 className="font-headline-md text-headline-md text-primary-container uppercase">Stock Ledger</h2>
          <span className="font-label-mono text-label-mono text-on-surface-variant opacity-70">SESS_ID: 8829-X</span>
        </div>
        <div className="bg-surface-container-lowest border-2 border-[#2D2D2D] p-container-padding flex items-center gap-4">
          <div className="bg-[#080808] flex-1 flex items-center px-3 py-2 border-b-2 border-secondary-container">
            <span className="material-symbols-outlined text-secondary-container mr-2">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-secondary-container font-label-mono placeholder:opacity-30 w-full uppercase" placeholder="QUERY PART_ID..." type="text"/>
            <span className="w-2 h-4 bg-secondary-container animate-pulse ml-1"></span>
          </div>
          <button className="bg-primary-container text-black font-label-mono px-4 py-2 shadow-[2px_2px_0px_0px_#FFFFFF] active:translate-x-[2px] active:translate-y-[2px] transition-all">
            FILTER
          </button>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-unit">
        <div className="bg-surface-container border border-primary-container p-container-padding flex flex-col justify-between h-24">
          <span className="font-label-mono text-label-mono text-primary-container opacity-60">TOTAL_SKU</span>
          <span className="font-headline-lg text-headline-lg text-primary-container leading-none">1,242</span>
        </div>
        <div className="bg-surface-container border border-error p-container-padding flex flex-col justify-between h-24">
          <span className="font-label-mono text-label-mono text-error opacity-60">CRITICAL_LOW</span>
          <span className="font-headline-lg text-headline-lg text-error leading-none">08</span>
        </div>
      </section>

      <section className="space-y-4">
        <div className="bg-surface-container border border-[#2D2D2D] overflow-hidden">
          <div className="bg-[#00FF41] px-3 py-1 flex justify-between items-center">
            <span className="font-label-mono text-black font-bold">ALPHA-7 PROCESSOR</span>
            <span className="bg-black text-primary-container text-[10px] px-2 font-bold">STABLE</span>
          </div>
          <div className="p-3 grid grid-cols-3 gap-2">
            <div className="col-span-1 border border-[#2D2D2D] aspect-square bg-surface-container-low flex items-center justify-center">
              <img alt="Pixel art style microprocessor" className="w-full h-full object-cover grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjVIDycQdtwJP8Tlreit9ijFdTq-4-JP-6jrkdYbbThRP39wn3RPjC0s9GXnJSyJ8t64TkD0KqT9fajhI5Ea7-ngtuwI9Mv6mPmVt6p3YEur_jQ0caMZLpityLDKVhLqm7CIepZvOyELkCQCSpR1GC2UCWqp7b5m_vWlRs8VtRpEvUIoJ3Pv6PY-JE25o3gk71G0rRiXha3RWtbtJom-HVby3Tac7MFhI2vKqBPANnmaiRyox_x61Y12yvRxz5tA167D1PfT-VpuPq"/>
            </div>
            <div className="col-span-2 space-y-2 font-label-mono">
              <div className="flex justify-between border-b border-[#2D2D2D] pb-1">
                <span className="text-on-surface-variant">PART_NO:</span>
                <span className="text-on-surface">RST-9902-A7</span>
              </div>
              <div className="flex justify-between border-b border-[#2D2D2D] pb-1">
                <span className="text-on-surface-variant">LOC:</span>
                <span className="text-on-surface">SEC_04 // B_12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">STOCK:</span>
                <span className="text-primary-container font-black text-xl">420 <span className="text-[10px] font-normal">UNIT</span></span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container border border-error overflow-hidden">
          <div className="bg-error px-3 py-1 flex justify-between items-center">
            <span className="font-label-mono text-on-error font-bold">FIBER COUPLER V4</span>
            <span className="bg-black text-error text-[10px] px-2 font-bold">REORDER</span>
          </div>
          <div className="p-3 grid grid-cols-3 gap-2">
            <div className="col-span-1 border border-[#2D2D2D] aspect-square bg-surface-container-low flex items-center justify-center">
              <img alt="Pixelated fiber optic cable connector" className="w-full h-full object-cover grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8YURsRTXJWINBk-MgUwlCA_RlqHH8o2eji9myEioRT9k-x7ZY9JlpBzW0gwsclLD5DJpOaqwtbMal80V3u1j6QYWrj4Lcvzm20pl894zhU36a13I6Eao3LTZvSKhPwgrjNQksCFzdhInDocsuxpNoBil0-g9wadxW9uKis4-4pyF2UlS1LwOvRQ6v8PbQkEBgKNA5Yr3JPXfFCbYpxaDMsc8bNEKm8A4wFDUFP01K5tP2SKOX4xB-jSAH4Tgm2dtOe-aYE_XTkvjU"/>
            </div>
            <div className="col-span-2 space-y-2 font-label-mono">
              <div className="flex justify-between border-b border-[#2D2D2D] pb-1">
                <span className="text-on-surface-variant">PART_NO:</span>
                <span className="text-on-surface">RST-1105-FB</span>
              </div>
              <div className="flex justify-between border-b border-[#2D2D2D] pb-1">
                <span className="text-on-surface-variant">LOC:</span>
                <span className="text-on-surface">SEC_01 // A_02</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">STOCK:</span>
                <span className="text-error font-black text-xl">003 <span className="text-[10px] font-normal">UNIT</span></span>
              </div>
            </div>
          </div>
          <div className="px-3 pb-3">
            <button className="w-full bg-error text-on-error font-label-mono py-2 shadow-[2px_2px_0px_0px_#FFFFFF] active:translate-x-[1px] active:translate-y-[1px] text-xs font-black">EMERGENCY REPLENISHMENT REQ</button>
          </div>
        </div>

        <div className="post-it p-4 mx-4 shadow-xl">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-gray-500/20"></div>
          <h3 className="font-headline-md text-black text-sm mb-2 font-bold uppercase tracking-tight underline">Stocktaking Note</h3>
          <p className="text-black font-body-md text-xs leading-relaxed">
            Aisle 4 sensor reporting ghost readings. Manually verify counts for all RST-Series capacitors before 18:00 Zulu.
          </p>
          <div className="mt-2 text-right">
            <span className="text-black font-label-mono text-[10px] font-bold">-- OPERATOR_99</span>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-lowest border border-[#2D2D2D] p-container-padding space-y-2 mb-8">
        <h4 className="font-label-mono text-[10px] text-on-surface-variant uppercase tracking-widest">Recent Transactions Log</h4>
        <div className="font-label-mono text-[11px] space-y-1">
          <div className="flex justify-between items-center text-primary-container opacity-80 border-b border-[#1A1A1A] py-1">
            <span>OUT // 042-CS x02</span>
            <span>14:32:01</span>
          </div>
          <div className="flex justify-between items-center text-on-surface-variant opacity-80 border-b border-[#1A1A1A] py-1">
            <span>IN // 9902-A7 x50</span>
            <span>12:15:44</span>
          </div>
          <div className="flex justify-between items-center text-error opacity-80 border-b border-[#1A1A1A] py-1">
            <span>ADJ // 1105-FB -05</span>
            <span>10:04:12</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StockPage;
