import { NavLink, Link } from "react-router-dom";
import { House, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";

const items = [{ icon: House, label: "Dashboard", to: "/home" }];

function Brand({ compact }) {
	return (
		<Link
			to="/"
			className="flex items-center gap-1 text-2xl font-extrabold tracking-[0.18em] select-none"
			aria-label="WTX"
		>
			<span className="bg-linear-to-r from-sky-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
				{compact ? "W" : "WTX"}
			</span>
			<span className="w-1.5 h-1.5 mt-3 rounded-full bg-linear-to-r from-sky-400 to-violet-400" />
		</Link>
	);
}

function NavItems({ compact, onNavigate }) {
	return (
		<nav className="flex flex-col gap-1.5 px-3 py-4">
			{items.map(({ icon: Icon, label, to }) => (
				<NavLink
					key={label}
					to={to}
					title={compact ? label : undefined}
					onClick={onNavigate}
					className={`flex items-center h-11 rounded-xl text-[15px] font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
						compact ? "justify-center" : "gap-3 px-3.5"
					}`}
				>
					<Icon size={20} className="shrink-0" />
					{!compact && <span>{label}</span>}
				</NavLink>
			))}
		</nav>
	);
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onClose }) {
	const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

	return (
		<>
			<aside
				className={`hidden lg:flex sticky top-0 h-dvh shrink-0 flex-col border-r border-slate-800 bg-slate-900 dark:bg-slate-950 transition-[width] duration-300 ease-in-out ${
					collapsed ? "w-20" : "w-64"
				}`}
			>
				<div
					className={`flex h-16 shrink-0 items-center border-b border-slate-800 ${
						collapsed ? "justify-center" : "justify-between px-5"
					}`}
				>
					{!collapsed && <Brand />}
					<button
						onClick={onToggle}
						className="flex items-center justify-center w-10 h-10 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
						aria-label={collapsed ? "Open sidebar" : "Collapse sidebar"}
						aria-expanded={!collapsed}
					>
						<ToggleIcon size={22} />
					</button>
				</div>
				<NavItems compact={collapsed} />
			</aside>

			<div
				onClick={onClose}
				className={`fixed inset-0 z-40 bg-slate-950/60 lg:hidden transition-opacity duration-300 ${
					mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
				}`}
			/>

			<aside
				className={`fixed top-0 left-0 z-50 h-dvh w-70 max-w-full flex flex-col border-r border-slate-800 bg-slate-900 dark:bg-slate-950 shadow-2xl lg:hidden transition-transform duration-300 ease-in-out ${
					mobileOpen ? "translate-x-0 visible" : "-translate-x-full invisible"
				}`}
			>
				<div className="flex h-16 shrink-0 items-center justify-between px-5 border-b border-slate-800">
					<Brand />
					<button
						onClick={onClose}
						className="flex items-center justify-center w-10 h-10 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
						aria-label="Close sidebar"
					>
						<X size={22} />
					</button>
				</div>
				<NavItems onNavigate={onClose} />
			</aside>
		</>
	);
}
