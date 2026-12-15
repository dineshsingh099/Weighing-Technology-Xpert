import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
	Activity,
	ArrowRight,
	Play,
	Crosshair,
	Zap,
	ShieldCheck,
	Gauge,
	FileText,
	Radio,
	Building2,
	HardDrive,
	WifiOff,
	Phone,
	Mail,
	MessageCircle,
	MapPin,
	Truck,
	Wrench,
	Headphones,
	BarChart3,
	CheckCircle2,
	Send,
	ChevronDown,
	Clock,
} from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const trust = [
	{ icon: Crosshair, label: "High Accuracy" },
	{ icon: Zap, label: "Real-Time Monitoring" },
	{ icon: ShieldCheck, label: "Safe & Reliable" },
];

const features = [
	{
		icon: Gauge,
		title: "Accurate Weight Capture",
		text: "Reads the weight straight from your weighbridge indicator for exact gross, tare and net values.",
	},
	{
		icon: ShieldCheck,
		title: "Overload Prevention",
		text: "Instant alerts when a vehicle crosses its permitted limit, before it leaves the yard.",
	},
	{
		icon: FileText,
		title: "Digital Records",
		text: "Every weighment is stored with date, time, vehicle and party details, ready to search.",
	},
	{
		icon: Radio,
		title: "RS232 Live Weight Integration",
		text: "Connect your RS232 weight indicator and see gross, tare and net weight live on screen.",
	},
	{
		icon: Building2,
		title: "Multi-Branch Management",
		text: "Use WTX at more than one branch from one account. Each branch keeps its records on its own computers.",
	},
	{
		icon: HardDrive,
		title: "Automatic Local Backup",
		text: "Records are backed up automatically on your own computer or drive. Company data is not uploaded.",
	},
];

const benefits = [
	"Remove manual entry mistakes",
	"Stop revenue loss from wrong weights",
	"Cut waiting time at the gate",
	"Print tickets and reports in seconds",
	"Meet legal and audit requirements",
	"Keep your billing and company data on your own computer",
];

const highlights = [
	{
		icon: Radio,
		title: "RS232 live weight",
		text: "See gross, tare and net weight as the truck is weighed.",
	},
	{
		icon: FileText,
		title: "Instant slips",
		text: "Print weighment slips and reports in seconds.",
	},
	{
		icon: ShieldCheck,
		title: "Overload alerts",
		text: "Know when a vehicle crosses its permitted limit.",
	},
	{
		icon: HardDrive,
		title: "Local Data Storage",
		text: "Billing and weighment data stays on your computer, even without internet.",
	},
];

const contactCards = [
	{
		icon: Phone,
		label: "Call us",
		value: "+91 98765 43210",
		href: "tel:+919876543210",
	},
	{
		icon: MessageCircle,
		label: "WhatsApp",
		value: "+91 98765 43210",
		href: "https://wa.me/919876543210",
	},
	{
		icon: Mail,
		label: "Email",
		value: "info@vehicleweightbridge.com",
		href: "mailto:info@vehicleweightbridge.com",
	},
	{
		icon: MapPin,
		label: "Office",
		value: "Industrial Area, Phase 2, Your City, India",
		href: "#contact",
	},
];

const serviceHighlights = [
	{ icon: Truck, label: "Software Setup" },
	{ icon: Gauge, label: "Training" },
	{ icon: Wrench, label: "Updates" },
	{ icon: Headphones, label: "Technical Support" },
];

const enquiryTypes = [
	"Software Setup Help",
	"Technical Support",
	"Demo Request",
	"Other Enquiry",
];

const privacy = [
	{
		icon: HardDrive,
		title: "Data stays on your computer",
		text: "Weighments, bills and company records are saved only on your machine.",
	},
	{
		icon: WifiOff,
		title: "Works without internet",
		text: "Keep weighing when the network is down. Internet is needed only to sign in.",
	},
	{
		icon: ShieldCheck,
		title: "Only account data online",
		text: "Only your account details are sent to our server.",
	},
];

const inputClass =
	"w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm font-medium outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

function Hero() {
	return (
		<>
			<Navbar />
			<section
				id="home"
				className="relative overflow-hidden bg-linear-to-br from-white via-white to-brand-soft/60 pt-16 lg:pt-0"
			>
				<div className="pointer-events-none absolute -top-40 right-0 h-140 w-140 rounded-full bg-linear-to-br from-brand-light/60 to-brand-soft/60 blur-2xl" />
				<div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
				<div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-brand" />

				<div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-10 px-4 py-10 sm:px-6 lg:min-h-screen lg:grid-cols-[1fr_1fr] lg:gap-12 lg:px-10 lg:pb-14 lg:pt-24 2xl:px-16">
					<div className="text-center lg:text-left">
						<span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-xs font-semibold text-brand sm:text-sm">
							<Activity className="h-4 w-4" />
							Smart Weighbridge Solution
						</span>

						<h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-[3.5rem] 2xl:text-6xl">
							Vehicle Weight
							<span className="block text-brand">Bridge</span>
						</h1>

						<p className="mt-5 text-lg font-medium sm:text-xl">
							Accurate Weighing. Smarter Management.
						</p>

						<p className="mx-auto mt-3 max-w-md text-[15px] leading-7 text-slate-600 sm:text-base lg:mx-0">
							Automate vehicle weighing, prevent overload, and manage records
							with ease.
						</p>

						<div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-5 lg:justify-start">
							<Link
								to="/dashboard"
								className="flex w-full items-center justify-center gap-2.5 rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-white shadow-xl shadow-brand/30 transition hover:bg-brand-dark sm:w-auto"
							>
								Get Started
								<ArrowRight className="h-4 w-4" />
							</Link>
							<a
								href="#contact"
								onClick={() => window.dispatchEvent(new Event("wtx-demo"))}
								className="group flex w-full items-center justify-center gap-3 rounded-full border border-brand/40 bg-white/70 py-2.5 text-[15px] font-semibold transition hover:border-brand sm:w-auto sm:border-0 sm:bg-transparent sm:py-0"
							>
								<span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand bg-white/60 transition group-hover:bg-brand group-hover:text-white sm:h-12 sm:w-12">
									<Play className="h-4 w-4 fill-current" />
								</span>
								Watch Demo
							</a>
						</div>

						<div className="mt-8 grid grid-cols-3 gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-5 sm:gap-y-3 lg:justify-start">
							{trust.map((t, i) => (
								<div key={t.label} className="flex items-center gap-5">
									<div className="flex w-full flex-col items-center gap-1.5 rounded-2xl bg-white/70 px-1 py-3 text-center text-[11px] font-semibold leading-tight shadow-sm sm:w-auto sm:flex-row sm:gap-2 sm:rounded-none sm:bg-transparent sm:p-0 sm:text-left sm:text-sm sm:shadow-none">
										<t.icon className="h-5 w-5 shrink-0 text-brand" />
										{t.label}
									</div>
									{i < trust.length - 1 && (
										<span className="hidden h-6 w-px bg-slate-300 sm:block" />
									)}
								</div>
							))}
						</div>
					</div>

					<div className="relative lg:w-full lg:justify-self-end">
						<div className="absolute -inset-3 rounded-[2.5rem] bg-linear-to-br from-brand/20 to-transparent blur-2xl" />
						<img
							src="/images/truck.webp"
							alt="Truck on a vehicle weighbridge with live weight display"
							width="1280"
							height="720"
							fetchpriority="high"
							decoding="async"
							className="relative aspect-16/10 w-full rounded-3xl object-cover shadow-2xl shadow-brand/20 ring-1 ring-white/60 lg:aspect-auto lg:h-110 lg:rounded-l-[4rem] xl:h-125"
						/>
					</div>
				</div>
			</section>
		</>
	);
}

function About() {
	return (
		<section id="about" className="bg-white py-14 sm:py-20">
			<div className="mx-auto grid max-w-[1600px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10 2xl:px-16">
				<div>
					<h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
						A weighbridge system built for busy yards
					</h2>
					<p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600">
						Vehicle Weight Bridge is software that works with your existing
						weighbridge and indicator in one simple workflow. A truck drives on,
						the weight is captured, the ticket is ready and the record is saved
						on your own computer, without paperwork.
					</p>
					<p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600">
						Built for factories, mines, ports, warehouses and construction sites
						that need to keep loads legal and operations moving.
					</p>
				</div>
				<div className="grid grid-cols-2 gap-4 sm:gap-6">
					{highlights.map((s) => (
						<div
							key={s.title}
							className="rounded-3xl bg-brand-soft/70 p-5 sm:p-6"
						>
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
								<s.icon className="h-5 w-5" />
							</span>
							<p className="mt-4 text-base font-bold">{s.title}</p>
							<p className="mt-1.5 text-sm leading-6 text-slate-600">
								{s.text}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

function Features() {
	return (
		<section id="features" className="bg-slate-50 py-14 sm:py-20">
			<div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 2xl:px-16">
				<div className="mx-auto max-w-2xl text-center">
					<h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
						Everything you need to weigh smarter
					</h2>
					<p className="mt-4 text-base text-slate-600">
						From the first axle on the platform to the final report, every step
						is covered.
					</p>
				</div>
				<div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{features.map((f) => (
						<div
							key={f.title}
							className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/10"
						>
							<span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
								<f.icon className="h-6 w-6" />
							</span>
							<h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
							<p className="mt-3 text-sm leading-7 text-slate-600">{f.text}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

function Benefits() {
	return (
		<section id="benefits" className="bg-white py-14 sm:py-20">
			<div className="mx-auto grid max-w-[1600px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10 2xl:px-16">
				<div className="order-2 lg:order-1">
					<img
						src="/images/truck.webp"
						alt="Weighbridge cabin and display board"
						width="1280"
						height="720"
						loading="lazy"
						decoding="async"
						className="h-64 w-full rounded-3xl object-cover object-right shadow-xl sm:h-80 lg:h-95"
					/>
				</div>
				<div className="order-1 lg:order-2">
					<h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
						Save time, money and trouble
					</h2>
					<ul className="mt-8 space-y-4">
						{benefits.map((b) => (
							<li key={b} className="flex items-start gap-3 text-base">
								<CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand" />
								{b}
							</li>
						))}
					</ul>
					<a
						href="#contact"
						className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
					>
						<BarChart3 className="h-4 w-4" />
						See it in action
					</a>
				</div>
			</div>
		</section>
	);
}

function Privacy() {
	return (
		<section className="relative overflow-hidden bg-ink py-14 sm:py-20">
			<div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
			<div className="pointer-events-none absolute -bottom-24 right-[8%] h-72 w-72 rounded-full bg-orange-400/15 blur-3xl" />
			<div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[radial-gradient(#fff_1px,transparent_1px)] bg-size-[24px_24px]" />

			<div className="relative mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 2xl:px-16">
				<div className="mx-auto max-w-2xl text-center text-white">
					<h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
						Your data. Your machine.
					</h2>
					<p className="mt-4 text-[15px] leading-7 text-white/75">
						Your billing and company data is not uploaded. Our server holds only
						account details.
					</p>
				</div>

				<div className="mt-10 grid gap-5 md:grid-cols-3">
					{privacy.map((p) => (
						<div
							key={p.title}
							className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur"
						>
							<span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-300">
								<p.icon className="h-6 w-6" />
							</span>
							<h3 className="mt-5 text-lg font-semibold text-white">
								{p.title}
							</h3>
							<p className="mt-2 text-sm leading-7 text-white/70">{p.text}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

function Contact() {
	const [type, setType] = useState("");
	const [note, setNote] = useState(null);

	useEffect(() => {
		const demo = () => setType("Demo Request");
		window.addEventListener("wtx-demo", demo);
		return () => window.removeEventListener("wtx-demo", demo);
	}, []);

	const send = (e) => {
		e.preventDefault();
		const d = Object.fromEntries(new FormData(e.currentTarget));
		if (!/^[+\d][\d\s-]{8,}$/.test(d.phone.trim()))
			return setNote("Enter a valid phone number.");
		const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\n\n${d.message}`;
		window.location.href = `mailto:info@vehicleweightbridge.com?subject=${encodeURIComponent(type)}&body=${encodeURIComponent(body)}`;
		setNote(
			"Your email app should open. Press send there to complete the enquiry.",
		);
	};

	return (
		<section
			id="contact"
			className="relative overflow-hidden bg-linear-to-br from-brand via-brand-dark to-brand-deep py-14 sm:py-20"
		>
			<div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-light/25 blur-3xl" />
			<div className="pointer-events-none absolute -bottom-32 right-[10%] h-80 w-80 rounded-full bg-orange-400/20 blur-3xl" />
			<div className="pointer-events-none absolute inset-0 opacity-[0.12] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />

			<div className="relative mx-auto grid w-full max-w-[1600px] gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-10 2xl:px-16">
				<div className="text-white">
					<span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold ring-1 ring-white/20 sm:text-sm">
						<span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
						Contact & Enquiry
					</span>
					<h2 className="mt-4 text-2xl font-bold sm:text-3xl lg:text-4xl">
						Ready to run your weighbridge with WTX?
					</h2>
					<p className="mt-3 max-w-xl text-[15px] leading-7 text-white/80">
						Share your requirement and our team will get back to you with the
						right solution within one working day.
					</p>

					<div className="relative mt-7 overflow-hidden rounded-3xl ring-1 ring-white/20">
						<img
							src="/images/truck.webp"
							alt="Truck on a weighbridge"
							width="1280"
							height="720"
							loading="lazy"
							decoding="async"
							className="h-52 w-full object-cover sm:h-64"
						/>
						<div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-brand-dark/20 to-transparent" />
						<div className="absolute bottom-3 left-3 w-44 rounded-2xl bg-ink/90 p-3 font-mono text-xs text-orange-400 shadow-xl ring-1 ring-white/10 backdrop-blur sm:bottom-4 sm:left-4 sm:w-48 sm:text-sm">
							<div className="mb-2 flex items-center justify-between font-sans text-xs font-semibold text-white/60">
								<span>Live weight</span>
								<span className="flex items-center gap-1.5 text-emerald-400">
									<span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
									Live
								</span>
							</div>
							<p className="flex justify-between">
								<span>Gross</span>
								<span>42.80 t</span>
							</p>
							<p className="flex justify-between">
								<span>Tare</span>
								<span>16.20 t</span>
							</p>
							<p className="flex justify-between font-bold text-orange-300">
								<span>Net</span>
								<span>26.60 t</span>
							</p>
						</div>
					</div>

					<div className="mt-5 flex flex-wrap gap-2.5">
						{serviceHighlights.map((s) => (
							<span
								key={s.label}
								className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold ring-1 ring-white/15 sm:text-[13px]"
							>
								<s.icon className="h-4 w-4 text-orange-300" />
								{s.label}
							</span>
						))}
					</div>

					<div className="mt-5 grid gap-3 sm:grid-cols-2">
						{contactCards.map((c) => (
							<a
								key={c.label}
								href={c.href}
								className="flex items-start gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15"
							>
								<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
									<c.icon className="h-5 w-5" />
								</span>
								<span className="min-w-0">
									<span className="block text-xs text-white/60">{c.label}</span>
									<span className="block break-words text-sm font-semibold leading-snug">
										{c.value}
									</span>
								</span>
							</a>
						))}
					</div>
				</div>

				<div className="self-start rounded-3xl bg-white p-6 shadow-2xl shadow-black/20 sm:p-8">
					<h3 className="text-xl font-bold sm:text-2xl">Send an enquiry</h3>
					<p className="mt-1 text-[13px] text-slate-500">
						Fill in the form and we will contact you shortly.
					</p>

					<form onSubmit={send} className="mt-6 grid gap-4 sm:grid-cols-2">
						<input
							type="text"
							name="name"
							required
							placeholder="Full name"
							className={inputClass}
						/>
						<input
							type="tel"
							name="phone"
							required
							placeholder="Phone number"
							className={inputClass}
						/>
						<input
							type="email"
							name="email"
							required
							placeholder="Email address"
							className={`${inputClass} sm:col-span-2`}
						/>
						<div className="relative sm:col-span-2">
							<select
								required
								value={type}
								onChange={(e) => setType(e.target.value)}
								className={`${inputClass} appearance-none pr-10`}
							>
								<option value="" disabled>
									Select enquiry type
								</option>
								{enquiryTypes.map((t) => (
									<option key={t} value={t}>
										{t}
									</option>
								))}
							</select>
							<ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
						</div>
						<textarea
							name="message"
							required
							rows={4}
							placeholder="Tell us about your requirement"
							className={`${inputClass} resize-none sm:col-span-2`}
						/>
						<button
							type="submit"
							className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark sm:col-span-2"
						>
							Send enquiry
							<Send className="h-4 w-4" />
						</button>
						{note && (
							<p
								role="status"
								className="text-[13px] font-medium text-brand sm:col-span-2"
							>
								{note}
							</p>
						)}
					</form>

					<div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
						<div className="flex items-center gap-3">
							<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
								<Headphones className="h-5 w-5" />
							</span>
							<div>
								<p className="text-[13px] font-bold leading-tight">
									24/7 Support
								</p>
								<p className="text-xs text-slate-500">Always here to help</p>
							</div>
						</div>
						<div className="flex items-center gap-3">
							<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
								<Clock className="h-5 w-5" />
							</span>
							<div>
								<p className="text-[13px] font-bold leading-tight">
									Quick Response
								</p>
								<p className="text-xs text-slate-500">Within 1 working day</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default function Landing() {
	return (
		<>
			<Hero />
			<About />
			<Features />
			<Benefits />
			<Privacy />
			<Contact />
			<Footer />
		</>
	);
}
