import { Link, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthField from "../../components/auth/AuthField";

export default function Login() {
	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();
		navigate("/home");
	};

	return (
		<AuthLayout
			title="Welcome back"
			subtitle="Login to manage your weighbridge."
			footer={
				<>
					Do not have an account?{" "}
					<Link
						to="/signup"
						className="font-semibold text-blue-600 dark:text-sky-400 hover:underline"
					>
						Sign up
					</Link>
				</>
			}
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

				<AuthField
					label="Password"
					id="password"
					type="password"
					required
					autoComplete="current-password"
					placeholder="Enter your password"
				/>

				<div className="flex items-center justify-between gap-3">
					<label className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300 cursor-pointer select-none">
						<input
							type="checkbox"
							name="remember"
							className="w-4 h-4 rounded accent-blue-600"
						/>
						Remember me
					</label>

					<Link
						to="/forgot-password"
						className="text-sm font-semibold text-blue-600 dark:text-sky-400 hover:underline"
					>
						Forgot password?
					</Link>
				</div>

				<button
					type="submit"
					className="group mt-1 inline-flex w-full items-center justify-center gap-2 h-12 px-8 text-[15px] font-semibold tracking-wide rounded-full bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 transition-all duration-300"
				>
					<span>Login</span>
					<LogIn
						size={18}
						className="transition-transform duration-300 group-hover:translate-x-0.5"
					/>
				</button>
			</form>
		</AuthLayout>
	);
}
