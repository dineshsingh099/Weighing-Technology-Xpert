import { useCallback, useEffect, useState } from "react";

const query = "(prefers-color-scheme: dark)";

const getSaved = () => {
	try {
		const saved = localStorage.getItem("theme");
		if (saved === "light" || saved === "dark") return saved;
	} catch {
		/* storage blocked */
	}
	return null;
};

const getSystem = () =>
	typeof window !== "undefined" && window.matchMedia(query).matches
		? "dark"
		: "light";

export default function useTheme() {
	const [theme, setThemeState] = useState(() => getSaved() ?? getSystem());

	// Apply theme to <html> and tell the browser which scheme the page uses,
	// so Chrome's own "dark mode" does not double-invert the page.
	useEffect(() => {
		const root = document.documentElement;
		root.classList.toggle("dark", theme === "dark");

		let meta = document.querySelector('meta[name="color-scheme"]');
		if (!meta) {
			meta = document.createElement("meta");
			meta.name = "color-scheme";
			document.head.appendChild(meta);
		}
		meta.content = theme === "dark" ? "dark" : "light";

		let themeColor = document.querySelector('meta[name="theme-color"]');
		if (!themeColor) {
			themeColor = document.createElement("meta");
			themeColor.name = "theme-color";
			document.head.appendChild(themeColor);
		}
		themeColor.content = theme === "dark" ? "#0f172a" : "#ffffff";
	}, [theme]);

	// Follow the phone/browser dark mode live, until the user picks a theme manually.
	useEffect(() => {
		const mql = window.matchMedia(query);
		const onChange = (e) => {
			if (!getSaved()) setThemeState(e.matches ? "dark" : "light");
		};
		mql.addEventListener("change", onChange);
		return () => mql.removeEventListener("change", onChange);
	}, []);

	// Manual choice (toggle button) is remembered.
	const setTheme = useCallback((next) => {
		setThemeState(next);
		try {
			localStorage.setItem("theme", next);
		} catch {
			/* storage blocked */
		}
	}, []);

	return [theme, setTheme];
}
