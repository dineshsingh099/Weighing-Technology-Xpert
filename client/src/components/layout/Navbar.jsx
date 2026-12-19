import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, LogIn } from "lucide-react";
import { Link } from "react-router-dom";

const navLinks = ["Home", "About", "Services", "Features", "Contact"];

export default function Navbar({ theme, setTheme }) {
	const [isOpen, setIsOpen] = useState(false);
	const [active, setActive] = useState("Home");

	const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

	useEffect(() => {
		document.body.style.overflow = isOpen ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [isOpen]);

	useEffect(() => {
		const closeOnDesktop = () => {
			if (window.innerWidth >= 1024) setIsOpen(false);
		};
		const closeOnEscape = (e) => {
			if (e.key === "Escape") setIsOpen(false);
		};
		window.addEventListener("resize", closeOnDesktop);
		window.addEventListener("keydown", closeOnEscape);
		return () => {
			window.removeEventListener("resize", closeOnDesktop);
			window.removeEventListener("keydown", closeOnEscape);
		};
	}, []);

	useEffect(() => {
		const updateActive = () => {
			const found = navLinks
				.map((link) => ({
					link,
					el: document.getElementById(link.toLowerCase()),
				}))
				.filter((item) => item.el);

			let current = "Home";

			found.forEach(({ link, el }) => {
				if (el.getBoundingClientRect().top <= 120) current = link;
			});

			const atBottom =
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 4;

			if (atBottom && found.length) current = found[found.length - 1].link;

			setActive(current);
		};

		updateActive();
		window.addEventListener("scroll", updateActive, { passive: true });
		window.addEventListener("resize", updateActive);
		return () => {
			window.removeEventListener("scroll", updateActive);
			window.removeEventListener("resize", updateActive);
		};
	}, []);

	const ThemeIcon = theme === "dark" ? Sun : Moon;

	return (
		<>
			<header className="fixed top-0 inset-x-0 z-30 h-18 backdrop-blur-xl bg-white/90 dark:bg-gray-900/90 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
				<div className="flex lg:grid lg:grid-cols-[1fr_auto_1fr] h-full w-full items-center justify-between px-4 sm:px-6 lg:px-8">
					<h1 className="flex shrink-0 items-center gap-1 text-2xl font-extrabold tracking-[0.18em] select-none lg:justify-self-start">
						<span className="bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-sky-400 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
							WTX
						</span>
						<span className="w-1.5 h-1.5 mt-3 rounded-full bg-linear-to-r from-blue-600 to-violet-600 dark:from-sky-400 dark:to-violet-400" />
					</h1>

					<nav className="hidden lg:flex items-center justify-center gap-8 text-[15px] font-medium tracking-wide text-slate-600 dark:text-slate-300">
						{navLinks.map((link) => (
							<a
								key={link}
								href={`#${link.toLowerCase()}`}
								onClick={() => setActive(link)}
								className={`relative py-2 transition-colors after:absolute after:left-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-linear-to-r after:from-blue-600 after:to-violet-600 after:transition-all after:duration-300 ${
									active === link
										? "text-slate-900 dark:text-white after:w-full"
										: "hover:text-slate-900 dark:hover:text-white after:w-0 hover:after:w-full"
								}`}
							>
								{link}
							</a>
						))}
					</nav>

					<div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:justify-self-end">
						<button
							onClick={toggleTheme}
							className="flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-300 dark:hover:border-slate-600 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
							aria-label="Toggle theme"
						>
							<ThemeIcon size={20} />
						</button>

						<Link
							to="/login"
							className="hidden lg:inline-flex group items-center justify-center gap-2 h-11 min-w-35 px-8 text-[15px] font-semibold tracking-wide rounded-full bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 transition-all duration-300"
						>
							<span>Login</span>
							<LogIn
								size={18}
								className="transition-transform duration-300 group-hover:translate-x-0.5"
							/>
						</Link>

						<button
							onClick={() => setIsOpen(true)}
							className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
							aria-label="Open menu"
						>
							<Menu size={26} />
						</button>
					</div>
				</div>
			</header>

			<div className="h-18" aria-hidden="true" />

			<div
				onClick={() => setIsOpen(false)}
				className={`fixed inset-0 z-40 bg-slate-950/60 lg:hidden transition-opacity duration-300 ${
					isOpen ? "opacity-100 visible" : "opacity-0 invisible"
				}`}
			/>

			<aside
				className={`fixed top-0 right-0 z-50 h-dvh w-70 sm:w-[320px] max-w-full overflow-y-auto bg-white dark:bg-slate-900 border-l border-gray-200 dark:border-slate-800 shadow-2xl lg:hidden flex flex-col px-6 pt-5 pb-6 transition-transform duration-300 ease-in-out ${
					isOpen ? "translate-x-0 visible" : "translate-x-full invisible"
				}`}
			>
				<div className="flex justify-end mb-8">
					<button
						onClick={() => setIsOpen(false)}
						className="flex items-center justify-center w-10 h-10 rounded-lg text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
						aria-label="Close menu"
					>
						<X size={26} />
					</button>
				</div>

				<div className="flex flex-col gap-7 text-base font-medium text-slate-600 dark:text-slate-300">
					{navLinks.map((link) => (
						<a
							key={link}
							href={`#${link.toLowerCase()}`}
							onClick={() => {
								setActive(link);
								setIsOpen(false);
							}}
							className={`relative w-fit pb-2 transition-colors after:absolute after:left-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-linear-to-r after:from-blue-500 after:to-violet-500 after:transition-all after:duration-300 ${
								active === link
									? "text-slate-900 dark:text-white after:w-full"
									: "hover:text-slate-900 dark:hover:text-white after:w-0 hover:after:w-full"
							}`}
						>
							{link}
						</a>
					))}
				</div>

				<div className="mt-auto pt-10">
					<Link
						to="/login"
						onClick={() => setIsOpen(false)}
						className="group inline-flex w-full items-center justify-center gap-2 h-12 px-8 text-[15px] font-semibold tracking-wide rounded-full bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 active:scale-[0.98] transition-all duration-300"
					>
						<span>Login</span>
						<LogIn
							size={18}
							className="transition-transform duration-300 group-hover:translate-x-0.5"
						/>
					</Link>
				</div>
			</aside>
		</>
	);
}
