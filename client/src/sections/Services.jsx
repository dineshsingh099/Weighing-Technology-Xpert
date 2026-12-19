import { Scale, Printer, BarChart3, Search } from "lucide-react";

const services = [
	{
		icon: Scale,
		title: "Weighment Entry",
		text: "Capture gross and tare weight with vehicle and party details in a few clicks.",
	},
	{
		icon: Printer,
		title: "Slip Printing",
		text: "Print clean weighment slips instantly, ready to hand over to the driver.",
	},
	{
		icon: BarChart3,
		title: "Shift Reports",
		text: "Get daily and shift-wise registers with totals, without manual calculation.",
	},
	{
		icon: Search,
		title: "Records & Search",
		text: "Find any past weighment by vehicle, party, or date within seconds.",
	},
];

export default function Services() {
	return (
		<div
			id="services"
			className="relative flex items-center lg:min-h-[calc(100dvh-4.5rem)] w-full overflow-hidden px-4 sm:px-12 lg:px-12 xl:px-40 py-14 sm:py-16 lg:py-20 text-gray-900 dark:text-white"
		>
			<div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-160 max-w-full h-75 rounded-full bg-linear-to-r from-blue-500/15 via-indigo-500/15 to-violet-500/15 blur-3xl" />

			<div className="relative w-full mx-auto max-w-7xl flex flex-col items-center gap-10 sm:gap-12">
				<div className="flex flex-col items-center gap-4 text-center">
					<h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
						How can we help?
					</h2>
					<p className="max-w-xl text-[15px] sm:text-[17px] leading-relaxed text-slate-500 dark:text-slate-400">
						Everything your weighbridge needs, from the first weighment to the
						final report.
					</p>
				</div>

				<div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
					{services.map(({ icon: Icon, title, text }) => (
						<div
							key={title}
							className="group p-px rounded-2xl bg-slate-200 dark:bg-slate-800 hover:bg-blue-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
						>
							<div className="flex items-center gap-4 sm:gap-5 h-full p-5 sm:p-7 rounded-[15px] bg-white dark:bg-slate-900">
								<div className="flex shrink-0 items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
									<Icon
										size={26}
										className="text-blue-600 dark:text-sky-400"
									/>
								</div>

								<div className="flex flex-col gap-1.5 text-left">
									<h3 className="text-lg font-semibold text-slate-900 dark:text-white">
										{title}
									</h3>
									<p className="text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">
										{text}
									</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
