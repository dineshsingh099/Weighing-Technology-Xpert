import useTheme from "../hooks/useTheme";
import Navbar from "../components/layout/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Services from "../sections/Services";
import Features from "../sections/Features";
import Contact from "../sections/Contact";
import Footer from "../components/layout/Footer";

function Landing() {
	const [theme, setTheme] = useTheme();

	return (
		<div className="min-h-screen bg-white text-gray-900 dark:bg-black dark:text-white transition-colors duration-300">
			<Navbar theme={theme} setTheme={setTheme} />
			<Hero />
			<About />
			<Services />
			<Features />
			<Contact />
			<Footer />
		</div>
	);
}

export default Landing;
