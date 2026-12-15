import { Suspense, useCallback, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Calendar, Clock, Menu } from "lucide-react";
import Sidebar from "../../components/Sidebar";

const titles = {
  "/dashboard": "Dashboard",
  "/dashboard/pending": "Pending",
  "/dashboard/vehicles": "Total Vehicles",
  "/dashboard/shift-report": "Shift Report",
  "/dashboard/owner": "Owner",
  "/dashboard/settings": "Settings",
};

function Topbar({ onMenu }) {
  const { pathname } = useLocation();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const title = titles[pathname.replace(/\/$/, "")] || "Dashboard";
  const time = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  const date = now.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-ink transition hover:bg-brand-soft lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
        <h1 className="text-base font-bold tracking-tight text-ink sm:text-lg">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 sm:flex">
          <Calendar className="h-3.5 w-3.5 text-brand" />
          <span>{date}</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-xl bg-brand-soft px-3 py-1.5 text-xs font-bold tabular-nums text-brand sm:text-sm">
          <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span>{time}</span>
        </div>
      </div>
    </header>
  );
}


export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openMenu = useCallback(() => setMenuOpen(true), []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar mobileOpen={menuOpen} onClose={closeMenu} />
      <div className="min-w-0 flex-1">
        <Topbar onMenu={openMenu} />
        <main className="mx-auto w-full max-w-[1600px] p-3 sm:p-4 lg:p-5">
          <Suspense fallback={<div className="h-64" />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
