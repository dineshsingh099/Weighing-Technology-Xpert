import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import useTheme from "../../hooks/useTheme";

export default function AuthLayout({ title, subtitle, children, footer }) {
	const [theme, setTheme] = useTheme();
	const ThemeIcon = theme === "dark" ? Sun : Moon;

	return (
		<div className="relative flex flex-col min-h-dvh w-full overflow-hidden bg-white dark:bg-black text-gray-900 dark:text-white transition-colors duration-300">
			<div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-160 max-w-full h-80 rounded-full bg-linear-to-r from-blue-500/20 via-indigo-500/20 to-violet-500/20 blur-3xl" />

			<header className="relative flex items-center justify-between px-4 sm:px-8 lg:px-12 h-18">
				<Link
					to="/"
					className="flex items-center gap-1 text-2xl font-extrabold tracking-[0.18em] select-none"
				>
					<span className="bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-sky-400 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
						WTX
					</span>
					<span className="w-1.5 h-1.5 mt-3 rounded-full bg-linear-to-r from-blue-600 to-violet-600 dark:from-sky-400 dark:to-violet-400" />
				</Link>

				<button
					onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
					className="flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
					aria-label="Toggle theme"
				>
					<ThemeIcon size={20} />
				</button>
			</header>

			<main className="relative flex flex-1 items-center justify-center px-4 pt-2 pb-8">
				<div className="w-full max-w-md flex flex-col gap-5 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl shadow-indigo-500/10">
					<div className="flex flex-col gap-2 text-center">
						<h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
							{title}
						</h1>
						<p className="text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">
							{subtitle}
						</p>
					</div>

					{children}

					{footer && (
						<p className="text-center text-[15px] text-slate-500 dark:text-slate-400">
							{footer}
						</p>
					)}
				</div>
			</main>
		</div>
	);
}
