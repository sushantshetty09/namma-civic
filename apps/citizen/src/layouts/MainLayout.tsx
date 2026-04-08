import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, PlusCircle, Map, ClipboardList, User, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Header */}
      <header className="sticky top-0 z-50 nav-blur px-6 py-4 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">
            Namma<span className="text-primary">Civic</span>
          </h1>
        </motion.div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
            <Bell size={20} className="text-slate-600" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white"></span>
          </button>
          <button className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
             <User size={24} className="m-auto text-slate-500" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24 container mx-auto px-4 max-w-lg">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md nav-blur rounded-3xl p-2 shadow-2xl z-50 flex items-center justify-around border border-white/40">
        <NavItem to="/" icon={<Home size={22} />} label="Home" />
        <NavItem to="/report" icon={<PlusCircle size={22} />} label="Report" />
        <NavItem to="/map" icon={<Map size={22} />} label="Map" />
        <NavItem to="/my-complaints" icon={<ClipboardList size={22} />} label="History" />
      </nav>
    </div>
  );
};

const NavItem = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex flex-col items-center gap-1 py-2 px-4 rounded-2xl transition-all duration-300 ${
        isActive ? 'text-primary bg-primary/10' : 'text-slate-400 hover:text-slate-600'
      }`
    }
  >
    {icon}
    <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
  </NavLink>
);

export default MainLayout;
