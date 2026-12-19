import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

const details = [
	{
		icon: Phone,
		label: "Phone",
		value: "+91 98765 43210",
		href: "tel:+919876543210",
	},
	{
		icon: Mail,
		label: "Email",
		value: "support@wtx.com",
		href: "mailto:support@wtx.com",
	},
	{
		icon: MapPin,
		label: "Address",
		value: "Industrial Area, Your City, India",
	},
	{
		icon: Clock,
		label: "Working Hours",
		value: "Mon to Sat, 9:00 AM to 6:00 PM",
	},
];

const inputClass =
	"w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[15px] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors";

export default function Contact() {
	const [sent, setSent] = useState(false);

	const handleSubmit = (e) => {
		e.preventDefault();
		e.currentTarget.reset();
		setSent(true);
	};

	return (
		<div
			id="contact"
			className="relative flex items-center lg:min-h-[calc(100dvh-4.5rem)] w-full overflow-hidden px-4 sm:px-12 lg:px-12 xl:px-40 py-14 sm:py-16 lg:py-14 text-gray-900 dark:text-white"
		>
			<div className="pointer-events-none absolute -bottom-32 right-0 w-140 max-w-full h-64 rounded-full bg-linear-to-r from-blue-500/15 via-indigo-500/15 to-violet-500/15 blur-3xl" />

			<div className="relative w-full mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16">
				<div className="flex flex-col items-center lg:items-start gap-5 text-center lg:text-left">
					<span className="inline-flex items-center px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm font-medium text-slate-600 dark:text-slate-300">
						Contact Us
					</span>

					<h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1]">
						<span className="text-slate-900 dark:text-white">
							Let us set up your
						</span>
						<br className="hidden sm:block" />
						<span className="bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-sky-400 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
							{" "}
							weighbridge
						</span>
					</h2>

					<p className="max-w-lg text-[15px] sm:text-[17px] leading-relaxed text-slate-500 dark:text-slate-400">
						Have a question or want a demo? Send us a message and we will get
						back to you shortly.
					</p>

					<div className="mt-2 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:max-w-lg gap-3 text-left">
						{details.map(({ icon: Icon, label, value, href }) => (
							<div key={label} className="flex items-center gap-4 min-w-0 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
								<div className="flex shrink-0 items-center justify-center w-11 h-11 rounded-full border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
									<Icon
										size={20}
										className="text-blue-600 dark:text-sky-400"
									/>
								</div>
								<div className="flex min-w-0 flex-col">
									<span className="text-sm text-slate-500 dark:text-slate-400">
										{label}
									</span>
									{href ? (
										<a
											href={href}
											className="text-base font-semibold break-words text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
										>
											{value}
										</a>
									) : (
										<span className="text-base font-semibold break-words text-slate-900 dark:text-white">
											{value}
										</span>
									)}
								</div>
							</div>
						))}
					</div>
				</div>

				<form
					onSubmit={handleSubmit}
					onChange={() => sent && setSent(false)}
					className="flex flex-col gap-4 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl shadow-indigo-500/10"
				>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<div className="flex flex-col gap-1.5">
							<label
								htmlFor="name"
								className="text-sm font-semibold text-slate-700 dark:text-slate-200"
							>
								Name
							</label>
							<input
								id="name"
								name="name"
								type="text"
								required
								placeholder="Your name"
								className={inputClass}
							/>
						</div>

						<div className="flex flex-col gap-1.5">
							<label
								htmlFor="phone"
								className="text-sm font-semibold text-slate-700 dark:text-slate-200"
							>
								Phone
							</label>
							<input
								id="phone"
								name="phone"
								type="tel"
								required
								placeholder="+91 00000 00000"
								className={inputClass}
							/>
						</div>
					</div>

					<div className="flex flex-col gap-1.5">
						<label
							htmlFor="email"
							className="text-sm font-semibold text-slate-700 dark:text-slate-200"
						>
							Email
						</label>
						<input
							id="email"
							name="email"
							type="email"
							required
							placeholder="you@company.com"
							className={inputClass}
						/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label
							htmlFor="message"
							className="text-sm font-semibold text-slate-700 dark:text-slate-200"
						>
							Message
						</label>
						<textarea
							id="message"
							name="message"
							rows={3}
							required
							placeholder="Tell us about your weighbridge"
							className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[15px] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors resize-none"
						/>
					</div>

					<button
						type="submit"
						className="group mt-1 inline-flex w-full items-center justify-center gap-2 h-12 px-8 text-[15px] font-semibold tracking-wide rounded-full bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 transition-all duration-300"
					>
						<span>Send Message</span>
						<Send
							size={17}
							className="transition-transform duration-300 group-hover:translate-x-0.5"
						/>
					</button>

					{sent && (
						<p
							role="status"
							className="flex items-center justify-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400"
						>
							<CheckCircle2 size={18} />
							Thanks, your message has been sent.
						</p>
					)}
				</form>
			</div>
		</div>
	);
}
