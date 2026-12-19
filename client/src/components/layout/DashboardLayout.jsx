import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, LogOut, Menu } from "lucide-react";
import useTheme from "../../hooks/useTheme";
import Sidebar from "./Sidebar";

export default function DashboardLayout({ children }) {
	const [theme, setTheme] = useTheme();
	const [collapsed, setCollapsed] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const ThemeIcon = theme === "dark" ? Sun : Moon;

	useEffect(() => {
		document.body.style.overflow = mobileOpen ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [mobileOpen]);

	useEffect(() => {
		const closeOnDesktop = () => {
			if (window.innerWidth >= 1024) setMobileOpen(false);
		};
		const closeOnEscape = (e) => {
			if (e.key === "Escape") setMobileOpen(false);
		};
		window.addEventListener("resize", closeOnDesktop);
		window.addEventListener("keydown", closeOnEscape);
		return () => {
			window.removeEventListener("resize", closeOnDesktop);
			window.removeEventListener("keydown", closeOnEscape);
		};
	}, []);

	return (
		<div className="flex min-h-dvh w-full bg-slate-50 dark:bg-black text-gray-900 dark:text-white transition-colors duration-300">
			<Sidebar
				collapsed={collapsed}
				onToggle={() => setCollapsed((c) => !c)}
				mobileOpen={mobileOpen}
				onClose={() => setMobileOpen(false)}
			/>

			<div className="relative flex min-w-0 flex-1 flex-col overflow-x-hidden">
				<div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-160 max-w-full h-80 rounded-full bg-linear-to-r from-blue-500/15 via-indigo-500/15 to-violet-500/15 blur-3xl" />

				<header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between px-4 sm:px-8 backdrop-blur-xl bg-white/90 dark:bg-gray-900/90 border-b border-slate-200 dark:border-slate-800">
					<button
						onClick={() => setMobileOpen(true)}
						className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
						aria-label="Open sidebar"
					>
						<Menu size={24} />
					</button>

					<div className="flex items-center gap-2 sm:gap-3 ml-auto">
						<button
							onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
							className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
							aria-label="Toggle theme"
						>
							<ThemeIcon size={19} />
						</button>

						<Link
							to="/login"
							className="flex items-center justify-center gap-2 h-10 w-10 sm:w-auto sm:px-4 rounded-full border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
							aria-label="Log out"
						>
							<LogOut size={18} />
							<span className="hidden sm:inline">Logout</span>
						</Link>
					</div>
				</header>

				<main className="relative flex flex-1 items-center justify-center px-4 sm:px-8 py-10">
					{children}
				</main>
			</div>
		</div>
	);
}
