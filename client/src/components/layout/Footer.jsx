import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = ["Home", "About", "Services", "Features", "Contact"];

const contactItems = [
	{ icon: Phone, value: "+91 98765 43210", href: "tel:+919876543210" },
	{ icon: Mail, value: "support@wtx.com", href: "mailto:support@wtx.com" },
	{ icon: MapPin, value: "Industrial Area, Your City, India" },
];

const linkClass =
	"hover:text-blue-600 dark:hover:text-sky-400 transition-colors";

export default function Footer() {
	return (
		<footer className="w-full px-4 sm:px-12 lg:px-12 xl:px-40 pt-12 sm:pt-14 pb-8 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 text-slate-600 dark:text-slate-300 transition-colors duration-300">
			<div className="w-full mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr] gap-10 lg:gap-16">
				<div className="flex flex-col items-start gap-4 sm:col-span-2 lg:col-span-1">
					<div className="flex items-center gap-1 text-2xl font-extrabold tracking-[0.18em] select-none">
						<span className="bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-sky-400 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
							WTX
						</span>
						<span className="w-1.5 h-1.5 mt-3 rounded-full bg-linear-to-r from-blue-600 to-violet-600 dark:from-sky-400 dark:to-violet-400" />
					</div>
					<p className="max-w-sm text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">
						Smart weighbridge software that keeps weighing fast, accurate, and
						free of paperwork.
					</p>
				</div>

				<div className="flex flex-col items-start gap-4">
					<h3 className="text-base font-semibold text-slate-900 dark:text-white">
						Quick Links
					</h3>
					<ul className="flex flex-wrap sm:flex-col gap-x-6 gap-y-2.5 text-[15px]">
						{quickLinks.map((link) => (
							<li key={link}>
								<a href={`#${link.toLowerCase()}`} className={linkClass}>
									{link}
								</a>
							</li>
						))}
						<li>
							<Link to="/login" className={linkClass}>
								Login
							</Link>
						</li>
					</ul>
				</div>

				<div className="flex flex-col items-start gap-4">
					<h3 className="text-base font-semibold text-slate-900 dark:text-white">
						Get in Touch
					</h3>
					<ul className="flex flex-col gap-3 text-[15px]">
						{contactItems.map(({ icon: Icon, value, href }) => (
							<li key={value} className="flex items-start gap-3">
								<Icon
									size={18}
									className="mt-0.5 shrink-0 text-blue-600 dark:text-sky-400"
								/>
								{href ? (
									<a href={href} className={`break-words ${linkClass}`}>
										{value}
									</a>
								) : (
									<span className="break-words">{value}</span>
								)}
							</li>
						))}
					</ul>
				</div>
			</div>

			<div className="w-full mx-auto max-w-7xl mt-10 sm:mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-sm text-slate-500 dark:text-slate-400">
				<p>© {new Date().getFullYear()} WTX. All rights reserved.</p>
				<p>Weighing Technology Xpress</p>
			</div>
		</footer>
	);
}
