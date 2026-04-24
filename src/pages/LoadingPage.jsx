const LoadingPage = () => {
  return (
    <div className="bg-surface-container-lowest text-on-surface font-body-md h-screen w-screen flex flex-col relative overflow-hidden">
      {/* Background Matrix/Scanline Overlay */}
      <div className="fixed inset-0 scanline pointer-events-none opacity-20 z-0"></div>

      <main className="flex-1 flex flex-col items-center justify-center p-gutter relative z-10">
        {/* Terminal Header Info (Top Left Decorative) */}
        <div className="absolute top-8 left-8 hidden md:block">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary-container text-sm">terminal</span>
            <span className="font-label-mono text-label-mono text-primary-container">BOOT_SEQUENCE.LOG</span>
          </div>
          <div className="font-label-mono text-[10px] text-primary-container opacity-40 space-y-1">
            <p>&gt; LOADING CORE MODULES...</p>
            <p>&gt; ENCRYPTING TUNNEL...</p>
            <p>&gt; HANDSHAKE ESTABLISHED</p>
          </div>
        </div>

        {/* The Main Logo Container */}
        <div className="flex flex-col items-center">
          {/* Large Pixelated Brand Label */}
          <div className="relative mb-12">
            <h1 className="font-headline-lg text-[64px] font-black text-primary-container tracking-tighter leading-none italic select-none pixel-glitch border-4 border-primary-container px-6 py-2 bg-background shadow-[8px_8px_0px_0px_#2D2D2D]">
              RST FLUX
            </h1>
            {/* Glitch Effect Decals */}
            <div className="absolute -top-2 -right-4 w-4 h-4 bg-secondary-container opacity-60"></div>
            <div className="absolute -bottom-1 -left-2 w-8 h-2 bg-error-container opacity-50"></div>
          </div>

          {/* Loading Progress Container */}
          <div className="w-64 space-y-4">
            <div className="flex justify-between items-end font-label-mono text-label-mono text-primary-container opacity-80">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">settings_input_component</span>
                INITIALIZING
              </span>
              <span>74%</span>
            </div>

            {/* Pixelated Loading Bar */}
            <div className="h-6 w-full border-2 border-outline-variant bg-surface-container-low p-1 relative overflow-hidden">
              <div className="h-full w-[74%] bg-primary-container shadow-[inset_-4px_0px_0px_0px_rgba(0,0,0,0.2)]"></div>
              {/* Pixel artifacts on the bar */}
              <div className="absolute inset-0 flex">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-1/12 h-full border-r border-background/20"></div>
                ))}
              </div>
            </div>
            <div className="font-label-mono text-[10px] text-center text-on-surface-variant tracking-[0.2em]">
              SECURE_X_PROTOCOL_V4.2.1
            </div>
          </div>
        </div>

        {/* Bento Grid Decoration (Subtle background elements) */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-lg grid grid-cols-4 gap-2 opacity-10 px-gutter">
          <div className="h-1 bg-primary-container"></div>
          <div className="h-1 bg-primary-container"></div>
          <div className="h-1 bg-primary-container opacity-50"></div>
          <div className="h-1 bg-primary-container opacity-20"></div>
        </div>
      </main>

      {/* Post-it Style Alert */}
      <div className="fixed top-12 right-6 md:right-12 z-20 hidden sm:block">
        <div className="bg-[#FFFF00] p-4 w-48 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rotate-3 border-2 border-black">
          {/* Tape visual */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-surface-variant/40 backdrop-blur-sm"></div>
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-black text-lg">priority_high</span>
            <span className="font-headline-md text-sm text-black font-black uppercase">MEMO</span>
          </div>
          <p className="font-body-md text-xs text-black leading-tight">
            DO NOT DISCONNECT. <br/>
            SYSTEM INTEGRITY <br/>
            AT 98.4%. <br/>
            STAY IN FLOW.
          </p>
        </div>
      </div>

      {/* Status Ticker Footer */}
      <footer className="h-12 bg-surface-container-lowest border-t-2 border-outline-variant flex items-center px-4 z-10">
        <div className="flex gap-4 overflow-hidden whitespace-nowrap">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary-container"></div>
            <span className="font-label-mono text-[10px] text-primary-container">SYS_OK</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary-container"></div>
            <span className="font-label-mono text-[10px] text-secondary-container">NODE_CONNECTED: HK-09</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-tertiary-container"></div>
            <span className="font-label-mono text-[10px] text-tertiary-container">LATENCY: 12MS</span>
          </div>
          <div className="flex items-center gap-2 opacity-50">
            <div className="w-2 h-2 bg-on-surface"></div>
            <span className="font-label-mono text-[10px]">ENCRYPTION: AES-256</span>
          </div>
        </div>
      </footer>

      {/* Background Pixel Noise */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] left-[15%] w-1 h-1 bg-primary-container opacity-20"></div>
        <div className="absolute top-[80%] left-[85%] w-2 h-2 bg-secondary-container opacity-20"></div>
        <div className="absolute top-[40%] right-[10%] w-1 h-3 bg-error-container opacity-10"></div>
        <div className="absolute bottom-[20%] left-[5%] w-4 h-1 bg-primary-container opacity-10"></div>
      </div>
    </div>
  );
};

export default LoadingPage;
