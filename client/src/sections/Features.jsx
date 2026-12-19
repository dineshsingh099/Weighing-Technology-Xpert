import {
	Keyboard,
	Users,
	Database,
	Truck,
	FileSpreadsheet,
	Lock,
} from "lucide-react";

const features = [
	{
		icon: Keyboard,
		title: "Keyboard Workflow",
		text: "Complete a weighment using shortcut keys, without reaching for the mouse.",
	},
	{
		icon: Truck,
		title: "Vehicle and Party Master",
		text: "Save vehicles, parties, and materials once and pick them in seconds.",
	},
	{
		icon: Users,
		title: "User Roles",
		text: "Give operators, supervisors, and owners the access each one needs.",
	},
	{
		icon: FileSpreadsheet,
		title: "Export Reports",
		text: "Download registers and totals as Excel or PDF for accounts and audits.",
	},
	{
		icon: Database,
		title: "Automatic Backup",
		text: "Your weighment data is backed up regularly, so nothing is ever lost.",
	},
	{
		icon: Lock,
		title: "Locked Entries",
		text: "Completed weighments are protected from edits and tracked for review.",
	},
];

export default function Features() {
	return (
		<div
			id="features"
			className="relative flex items-center lg:min-h-[calc(100dvh-4.5rem)] w-full overflow-hidden px-4 sm:px-12 lg:px-12 xl:px-40 py-14 sm:py-16 lg:py-12 bg-slate-50 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-900 text-gray-900 dark:text-white transition-colors duration-300"
		>
			<div className="relative w-full mx-auto max-w-7xl flex flex-col items-center gap-8 sm:gap-10">
				<div className="flex flex-col items-center gap-3 text-center">
					<span className="inline-flex items-center px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-sm font-medium text-slate-600 dark:text-slate-300">
						Features
					</span>

					<h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
						<span className="text-slate-900 dark:text-white">
							Powerful features,
						</span>
						<span className="bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-sky-400 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
							{" "}
							kept simple
						</span>
					</h2>

					<p className="max-w-2xl text-[15px] sm:text-base leading-relaxed text-slate-500 dark:text-slate-400">
						Built for daily use at the weighbridge, with everything an operator
						and an owner need.
					</p>
				</div>

				<div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{features.map(({ icon: Icon, title, text }) => (
						<div
							key={title}
							className="group flex items-start gap-4 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:-translate-y-1 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
						>
							<div className="flex shrink-0 items-center justify-center w-11 h-11 rounded-xl bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/30">
								<Icon size={20} />
							</div>
							<div className="flex flex-col gap-1">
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
