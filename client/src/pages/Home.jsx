import DashboardLayout from "../components/layout/DashboardLayout";

export default function Home() {
	return (
		<DashboardLayout>
			<h1 className="text-center text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
				<span className="text-slate-900 dark:text-white">Welcome to </span>
				<span className="bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-sky-400 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
					WTX
				</span>
			</h1>
		</DashboardLayout>
	);
}
