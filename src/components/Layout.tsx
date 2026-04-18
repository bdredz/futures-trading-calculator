import { Outlet, NavLink } from 'react-router-dom';
import { Calculator, Search, Settings } from './ui/Icons';

export default function Layout() {
  return (
    <div className="min-h-screen bg-base text-text-primary font-sans selection:bg-accent selection:text-black">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="border-b border-border-subtle sticky top-0 bg-base/80 backdrop-blur-md z-40">
        <div className="max-w-header mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent-dark rounded-lg flex items-center justify-center text-black font-bold text-sm select-none">
              F
            </div>
            <span className="text-lg font-semibold tracking-tight text-text-primary">
              Futures<span className="text-text-dimmed">Calc</span>
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-1">
            <NavItem to="/calc" icon={<Calculator size={15} />} label="Calculator" />
            <NavItem to="/search" icon={<Search size={15} />} label="Search" />
            <NavItem to="/settings" icon={<Settings size={15} />} label="Settings" />
          </nav>
        </div>
      </header>

      {/* ── Main content ───────────────────────────────────────────────── */}
      <main className="max-w-content mx-auto px-4 sm:px-6 pt-6 pb-28">
        <Outlet />
      </main>

      {/* ── Mobile bottom nav ──────────────────────────────────────────── */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-elevated border-t border-border-subtle z-40 flex">
        <MobileNavItem to="/calc" icon={<Calculator size={20} />} label="Calculator" />
        <MobileNavItem to="/search" icon={<Search size={20} />} label="Search" />
        <MobileNavItem to="/settings" icon={<Settings size={20} />} label="Settings" />
      </nav>
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
          isActive
            ? 'bg-accent/10 text-accent'
            : 'text-text-muted hover:text-text-primary hover:bg-border-default/40'
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}

function MobileNavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex-1 flex flex-col items-center justify-center py-3 gap-1 text-[10px] font-medium tracking-wider uppercase transition-colors ${
          isActive ? 'text-accent' : 'text-text-dimmed'
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}
