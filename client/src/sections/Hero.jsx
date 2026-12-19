import React from "react";
import { ArrowRight, Phone } from "lucide-react";

export default function Hero() {
	return (
		<div
			id="home"
			className="relative flex items-center min-h-[calc(100dvh-4.5rem)] w-full overflow-hidden px-4 sm:px-12 lg:px-12 xl:px-40 py-12 text-gray-900 dark:text-white"
		>
			<div className="pointer-events-none absolute -top-24 left-0 w-[560px] max-w-full h-[320px] rounded-full bg-linear-to-r from-blue-500/20 via-indigo-500/20 to-violet-500/20 blur-3xl" />

			<div className="relative w-full mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
				<div className="flex flex-col items-center lg:items-start gap-5 text-center lg:text-left">
					<h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.15]">
						<span className="text-slate-900 dark:text-white">
							Smart Weighbridge Software
						</span>
						<br className="hidden sm:block" />
						<span className="bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-sky-400 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
							{" "}
							For Faster, Accurate Weighing
						</span>
					</h1>

					<p className="max-w-lg text-[15px] sm:text-[17px] leading-relaxed text-slate-500 dark:text-slate-400">
						Manage vehicle weighing, slips, and shift reports in one simple
						system. Fewer errors, less paperwork, faster operations.
					</p>

					<div className="mt-3 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
						<a
							href="#services"
							className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 h-12 px-8 text-[15px] font-semibold tracking-wide rounded-full bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
						>
							<span>Explore Solutions</span>
							<ArrowRight
								size={18}
								className="transition-transform duration-300 group-hover:translate-x-0.5"
							/>
						</a>

						<a
							href="#contact"
							className="inline-flex w-full sm:w-auto items-center justify-center gap-2 h-12 px-8 text-[15px] font-semibold tracking-wide rounded-full border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
						>
							<Phone size={17} />
							<span>Contact Us</span>
						</a>
					</div>
				</div>

				<div className="w-full aspect-video overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 shadow-2xl shadow-indigo-500/10">
					<img
						src="/hero.webp"
						alt="Truck on a weighbridge with digital weight indicators"
						width="1376"
						height="768"
						fetchPriority="high"
						className="w-full h-full object-cover"
					/>
				</div>
			</div>
		</div>
	);
}
