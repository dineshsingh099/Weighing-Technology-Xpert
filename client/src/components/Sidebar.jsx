import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Clock,
  FileBarChart,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  Settings,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { btnGhost, btnPrimary, plainInputClass } from "./ui";

const mainNav = [
  { icon: LayoutDashboard, label: "Dashboard", to: "/dashboard" },
  { icon: Clock, label: "Pending", to: "/dashboard/pending" },
  { icon: Truck, label: "Total Vehicles", to: "/dashboard/vehicles" },
  { icon: FileBarChart, label: "Shift Report", to: "/dashboard/shift-report" },
];

const ownerNav = {
  icon: ShieldCheck,
  label: "Owner",
  to: "/dashboard/owner",
};

const settingsNav = {
  icon: Settings,
  label: "Settings",
  to: "/dashboard/settings",
};


const companyName = "Raj Corporation";

const initials = companyName
  .split(" ")
  .map((word) => word[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

const baseItem =
  "relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition";

const activeItem =
  "bg-white/10 text-white before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-full before:bg-brand-light";

const idleItem = "text-slate-400 hover:bg-white/5 hover:text-white";

export default function Sidebar({ mobileOpen = false, onClose = () => {} }) {
  const [collapsed, setCollapsed] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => {
      if (e.matches) onClose();
    };

    document.addEventListener("keydown", onKey);
    media.addEventListener("change", onChange);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onChange);
      document.body.style.overflow = "";
    };
  }, [mobileOpen, onClose]);

  const hideWhenCollapsed = collapsed ? "lg:hidden" : "";
  const centerWhenCollapsed = collapsed ? "lg:justify-center" : "";
  const ownerActive = pathname === ownerNav.to;

  const itemClass = ({ isActive }) =>
    `${baseItem} ${centerWhenCollapsed} ${isActive ? activeItem : idleItem}`;

  const openOwner = () => setPasswordOpen(true);

  const handleOwnerSubmit = () => {
    setPasswordOpen(false);
    onClose();
    navigate(ownerNav.to);
  };

  const handleLogout = () => {
    onClose();
    navigate("/login");
  };

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-ink/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <nav
        className={`fixed inset-y-0 left-0 z-50 flex w-64 max-w-[85vw] flex-col border-r border-white/10 bg-ink p-4 text-white transition-all duration-300 lg:sticky lg:top-0 lg:z-40 lg:h-screen lg:max-w-none lg:shrink-0 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:w-20" : "lg:w-64"}`}
      >
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-4 top-6 hidden h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-brand shadow-md transition hover:bg-brand hover:text-white lg:flex"
        >
          <ChevronRight
            strokeWidth={2.5}
            className={`h-4 w-4 transition-transform duration-300 ${
              collapsed ? "" : "rotate-180"
            }`}
          />
        </button>

        <header className="flex shrink-0 items-center gap-2">
          <Link
            to="/"
            title={companyName}
            onClick={onClose}
            className="flex h-12 min-w-0 flex-1 items-center lg:justify-center"
          >
            <span
              className={`block w-full truncate px-1 text-lg font-bold ${hideWhenCollapsed}`}
            >
              {companyName}
            </span>
            {collapsed && (
              <span className="hidden text-xl font-extrabold tracking-tight lg:block">
                {initials}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="mt-6 flex-1 space-y-5 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="space-y-1">
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  onClick={onClose}
                  title={item.label}
                  className={itemClass}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  <span className={`whitespace-nowrap ${hideWhenCollapsed}`}>
                    {item.label}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div>
            {collapsed && (
              <hr className="mx-3 mb-2 hidden border-white/10 lg:block" />
            )}
            <p
              className={`mb-2 px-3.5 text-xs font-semibold text-slate-500 ${hideWhenCollapsed}`}
            >
              Owner
            </p>
            <button
              type="button"
              onClick={openOwner}
              title={ownerNav.label}
              className={`${baseItem} w-full ${centerWhenCollapsed} ${
                ownerActive ? activeItem : idleItem
              }`}
            >
              <ownerNav.icon className="h-5 w-5 shrink-0" />
              <span className={`flex-1 whitespace-nowrap text-left ${hideWhenCollapsed}`}>
                {ownerNav.label}
              </span>
              <Lock className={`h-4 w-4 shrink-0 ${hideWhenCollapsed}`} />
            </button>
          </div>
        </div>

        <div className="mt-3 shrink-0 space-y-1 border-t border-white/10 pt-3">
          <NavLink
            to={settingsNav.to}
            end
            onClick={onClose}
            title={settingsNav.label}
            className={itemClass}
          >
            <settingsNav.icon className="h-5 w-5 shrink-0" />
            <span className={hideWhenCollapsed}>{settingsNav.label}</span>
          </NavLink>
          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className={`${baseItem} w-full ${centerWhenCollapsed} text-slate-400 hover:bg-red-500/10 hover:text-red-400`}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            <span className={hideWhenCollapsed}>Logout</span>
          </button>
        </div>
      </nav>

      {passwordOpen && (
        <OwnerPasswordModal
          onClose={() => setPasswordOpen(false)}
          onSubmit={handleOwnerSubmit}
        />
      )}
    </>
  );
}

function OwnerPasswordModal({ onClose, onSubmit }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-ink/70 p-3 pt-[20vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Owner access"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] rounded-2xl bg-white p-5 text-ink shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-bold">Owner Access</h2>
              <p className="text-xs text-slate-500">Enter password to continue</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <label className="mt-4 block">
          <span className="mb-1 block text-[13px] font-semibold">Password</span>
          <div className="relative">
            <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
            <input
              autoFocus
              type="password"
              placeholder="Owner password"
              className={`${plainInputClass} pl-11`}
            />
          </div>
        </label>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" onClick={onClose} className={btnGhost}>
            Cancel
          </button>
          <button type="submit" className={btnPrimary}>
            Unlock
          </button>
        </div>
      </form>
    </div>
  );
}
