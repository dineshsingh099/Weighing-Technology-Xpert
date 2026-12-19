import { useCallback, useEffect, useState } from "react";

const query = "(prefers-color-scheme: dark)";

const getSaved = () => {
	try {
		const saved = localStorage.getItem("theme");
		if (saved === "light" || saved === "dark") return saved;
	} catch {
		return null;
	}
	return null;
};

const getSystem = () =>
	typeof window !== "undefined" && window.matchMedia(query).matches
		? "dark"
		: "light";

const setMeta = (name, content) => {
	let meta = document.querySelector(`meta[name="${name}"]`);
	if (!meta) {
		meta = document.createElement("meta");
		meta.name = name;
		document.head.appendChild(meta);
	}
	meta.content = content;
};

export default function useTheme() {
	const [theme, setThemeState] = useState(() => getSaved() ?? getSystem());

	useEffect(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");
		setMeta("color-scheme", theme);
		setMeta("theme-color", theme === "dark" ? "#0f172a" : "#ffffff");
	}, [theme]);

	useEffect(() => {
		const mql = window.matchMedia(query);
		const onChange = (e) => {
			if (!getSaved()) setThemeState(e.matches ? "dark" : "light");
		};
		mql.addEventListener("change", onChange);
		return () => mql.removeEventListener("change", onChange);
	}, []);

	const setTheme = useCallback((next) => {
		setThemeState(next);
		try {
			localStorage.setItem("theme", next);
		} catch {
			return;
		}
	}, []);

	return [theme, setTheme];
}
