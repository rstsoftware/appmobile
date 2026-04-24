import { NavLink, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard' || location.pathname === '/';

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen pb-24 relative overflow-x-hidden">
      {/* Background Matrix/Scanline Overlay */}
      <div className="fixed inset-0 scanline pointer-events-none opacity-20 z-50"></div>

      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-5 py-3 h-16 bg-[#000000] border-b-2 border-[#2D2D2D] shadow-[4px_4px_0px_0px_rgba(0,255,65,0.2)] sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#00FF41]">terminal</span>
          <h1 className="text-2xl font-black text-[#00FF41] tracking-tighter italic font-['Space_Grotesk'] uppercase">RST FLUX</h1>
        </div>
        <button className="active:translate-x-[2px] active:translate-y-[2px] transition-transform p-1 hover:bg-[#1A1A1A] hover:text-[#00FF41]">
          <span className="material-symbols-outlined text-[#00FF41]">settings</span>
        </button>
      </header>

      {/* Main Content */}
      <main className={`${isDashboard ? 'pixel-grid' : ''} min-h-[calc(100vh-144px)] relative overflow-hidden`}>
        {children}
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-stretch bg-[#1A1A1A] h-20 pb-safe border-t-2 border-[#2D2D2D]">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center p-2 transition-all flex-1 ${
              isActive || location.pathname === '/'
                ? 'bg-[#00FF41] text-black shadow-[2px_2px_0px_0px_#FFFFFF]'
                : 'text-[#00FF41] opacity-50 hover:bg-[#2D2D2D]'
            }`
          }
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
          <span className="font-['Space_Grotesk'] text-[10px] font-black uppercase mt-1">DASHBOARD</span>
        </NavLink>

        <NavLink
          to="/faults"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center p-2 transition-all flex-1 border-x border-[#2D2D2D] ${
              isActive
                ? 'bg-[#00FF41] text-black shadow-[2px_2px_0px_0px_#FFFFFF]'
                : 'text-[#00FF41] opacity-50 hover:bg-[#2D2D2D]'
            }`
          }
        >
          <span className="material-symbols-outlined">error</span>
          <span className="font-['Space_Grotesk'] text-[10px] font-black uppercase mt-1">FAULTS</span>
        </NavLink>

        <NavLink
          to="/services"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center p-2 transition-all flex-1 ${
              isActive
                ? 'bg-[#00FF41] text-black shadow-[2px_2px_0px_0px_#FFFFFF]'
                : 'text-[#00FF41] opacity-50 hover:bg-[#2D2D2D]'
            }`
          }
        >
          <span className="material-symbols-outlined">settings_input_component</span>
          <span className="font-['Space_Grotesk'] text-[10px] font-black uppercase mt-1">SERVICES</span>
        </NavLink>

        <NavLink
          to="/stock"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center p-2 transition-all flex-1 border-l border-[#2D2D2D] ${
              isActive
                ? 'bg-[#00FF41] text-black shadow-[2px_2px_0px_0px_#FFFFFF]'
                : 'text-[#00FF41] opacity-50 hover:bg-[#2D2D2D]'
            }`
          }
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>inventory_2</span>
          <span className="font-['Space_Grotesk'] text-[10px] font-black uppercase mt-1">STOCK</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default Layout;
