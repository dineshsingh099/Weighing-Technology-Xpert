import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthField from "../../components/auth/AuthField";

export default function ForgotPassword() {
	const [email, setEmail] = useState("");
	const [sent, setSent] = useState(false);

	const handleSubmit = (e) => {
		e.preventDefault();
		setEmail(new FormData(e.currentTarget).get("email"));
		setSent(true);
	};

	const backLink = (
		<Link
			to="/login"
			className="inline-flex items-center justify-center gap-2 font-semibold text-blue-600 dark:text-sky-400 hover:underline"
		>
			<ArrowLeft size={16} />
			Back to login
		</Link>
	);

	if (sent) {
		return (
			<AuthLayout
				title="Check your email"
				subtitle={`We sent a password reset link to ${email}.`}
				footer={backLink}
			>
				<div className="flex flex-col items-center gap-4 text-center">
					<div className="flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
						<CheckCircle2 size={32} />
					</div>
					<p className="text-[15px] leading-relaxed text-slate-500 dark:text-slate-400">
						Did not get it? Check your spam folder or try again with another
						email.
					</p>
					<button
						type="button"
						onClick={() => setSent(false)}
						className="inline-flex w-full items-center justify-center h-12 px-8 text-[15px] font-semibold tracking-wide rounded-full border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors duration-300"
					>
						Try another email
					</button>
				</div>
			</AuthLayout>
		);
	}

	return (
		<AuthLayout
			title="Forgot password?"
			subtitle="Enter your email and we will send you a link to reset it."
			footer={backLink}
		>
			<form onSubmit={handleSubmit} className="flex flex-col gap-4">
				<AuthField
					label="Email"
					id="email"
					type="email"
					required
					autoComplete="email"
					placeholder="you@company.com"
				/>

				<button
					type="submit"
					className="group mt-1 inline-flex w-full items-center justify-center gap-2 h-12 px-8 text-[15px] font-semibold tracking-wide rounded-full bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 transition-all duration-300"
				>
					<span>Send Reset Link</span>
					<Send
						size={17}
						className="transition-transform duration-300 group-hover:translate-x-0.5"
					/>
				</button>
			</form>
		</AuthLayout>
	);
}
