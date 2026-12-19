import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";

const getInitialTheme = () => {
	try {
		const saved = localStorage.getItem("theme");
		if (saved === "light" || saved === "dark") return saved;
	} catch {
		return "light";
	}
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
};

function Landing() {
	const [theme, setTheme] = useState(getInitialTheme);

	useEffect(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");
		try {
			localStorage.setItem("theme", theme);
		} catch {
			return;
		}
	}, [theme]);

	return (
		<div className="min-h-screen bg-white text-gray-900 dark:bg-black dark:text-white transition-colors duration-300">
			<Navbar theme={theme} setTheme={setTheme} />
			<Hero />
		</div>
	);
}

export default Landing;
