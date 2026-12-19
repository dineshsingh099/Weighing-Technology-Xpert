import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const inputClass =
	"w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[15px] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors";

export default function AuthField({
	label,
	id,
	type = "text",
	labelAction,
	...rest
}) {
	const [visible, setVisible] = useState(false);
	const isPassword = type === "password";

	return (
		<div className="flex flex-col gap-1.5">
			<div className="flex items-center justify-between">
				<label
					htmlFor={id}
					className="text-sm font-semibold text-slate-700 dark:text-slate-200"
				>
					{label}
				</label>
				{labelAction}
			</div>

			<div className="relative">
				<input
					id={id}
					name={id}
					type={isPassword && visible ? "text" : type}
					className={`${inputClass} ${isPassword ? "pr-12" : ""}`}
					{...rest}
				/>

				{isPassword && (
					<button
						type="button"
						onClick={() => setVisible((v) => !v)}
						className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
						aria-label={visible ? "Hide password" : "Show password"}
					>
						{visible ? <EyeOff size={18} /> : <Eye size={18} />}
					</button>
				)}
			</div>
		</div>
	);
}
