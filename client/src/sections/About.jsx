import { ShieldCheck, Zap, UserCheck, FileMinus } from "lucide-react";

const benefits = [
	{
		icon: ShieldCheck,
		title: "No Manual Errors",
		text: "Weights are captured directly, so calculation mistakes and disputes drop.",
	},
	{
		icon: Zap,
		title: "Faster Turnaround",
		text: "Vehicles move through the weighbridge quicker, with less waiting time.",
	},
	{
		icon: UserCheck,
		title: "Clear Accountability",
		text: "Every entry is tracked, so owners always know who recorded what.",
	},
	{
		icon: FileMinus,
		title: "Less Paperwork",
		text: "No more handwritten registers or loose slips to maintain.",
	},
];

export default function About() {
	return (
		<div
			id="about"
			className="relative flex items-center lg:min-h-[calc(100dvh-4.5rem)] w-full overflow-hidden px-4 sm:px-12 lg:px-12 xl:px-40 py-14 sm:py-16 lg:py-20 bg-slate-50 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-900 text-gray-900 dark:text-white transition-colors duration-300"
		>
			<div className="relative w-full mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16">
				<div className="flex flex-col items-center lg:items-start gap-5 text-center lg:text-left">
					<span className="inline-flex items-center px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-sm font-medium text-slate-600 dark:text-slate-300">
						About WTX
					</span>

					<h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1]">
						<span className="text-slate-900 dark:text-white">
							Why weighbridges
						</span>
						<br className="hidden sm:block" />
						<span className="bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-sky-400 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
							{" "}
							need better software
						</span>
					</h2>

					<p className="max-w-lg text-[15px] sm:text-[17px] leading-relaxed text-slate-500 dark:text-slate-400">
						Handwritten registers and manual totals lead to mistakes, long
						queues, and disputes over weight. WTX removes that risk, so your
						team works faster and your records stay accurate.
					</p>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
					{benefits.map(({ icon: Icon, title, text }) => (
						<div
							key={title}
							className="flex items-start sm:items-center gap-4 px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 dark:hover:border-blue-500 transition-colors duration-300"
						>
							<div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 text-white">
								<Icon size={18} />
							</div>
							<div className="flex flex-col gap-0.5">
								<h3 className="text-base font-semibold text-slate-900 dark:text-white">
									{title}
								</h3>
								<p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
									{text}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
