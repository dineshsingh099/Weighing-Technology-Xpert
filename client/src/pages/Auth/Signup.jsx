import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthField from "../../components/auth/AuthField";

export default function Signup() {
	const navigate = useNavigate();
	const [error, setError] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		const password = data.get("password");

		if (password.length < 8) {
			setError("Password must be at least 8 characters.");
			return;
		}

		setError("");
		navigate("/login");
	};

	return (
		<AuthLayout
			title="Create your account"
			subtitle="Start managing your weighbridge in minutes."
			footer={
				<>
					Already have an account?{" "}
					<Link
						to="/login"
						className="font-semibold text-blue-600 dark:text-sky-400 hover:underline"
					>
						Login
					</Link>
				</>
			}
		>
			<form
				onSubmit={handleSubmit}
				onChange={() => error && setError("")}
				className="flex flex-col gap-4"
			>
				<AuthField
					label="Name"
					id="name"
					required
					autoComplete="name"
					placeholder="Your name"
				/>

				<AuthField
					label="Email"
					id="email"
					type="email"
					required
					autoComplete="email"
					placeholder="you@company.com"
				/>

				<AuthField
					label="Password"
					id="password"
					type="password"
					required
					autoComplete="new-password"
					placeholder="At least 8 characters"
				/>

				{error && (
					<p
						role="alert"
						className="text-sm font-semibold text-red-600 dark:text-red-400"
					>
						{error}
					</p>
				)}

				<button
					type="submit"
					className="group mt-1 inline-flex w-full items-center justify-center gap-2 h-12 px-8 text-[15px] font-semibold tracking-wide rounded-full bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 transition-all duration-300"
				>
					<span>Create Account</span>
					<UserPlus
						size={18}
						className="transition-transform duration-300 group-hover:translate-x-0.5"
					/>
				</button>
			</form>
		</AuthLayout>
	);
}
