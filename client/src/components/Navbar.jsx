import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight, LogIn } from "lucide-react";

const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Features", id: "features" },
  { label: "Benefits", id: "benefits" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const anchor = (id) => (isHome ? `#${id}` : `/#${id}`);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      if (!isHome) {
        setActive("");
        return;
      }
      const offset = window.scrollY + 120;
      let current = "home";
      links.forEach((l) => {
        const el = document.getElementById(l.id);
        if (el && el.offsetTop <= offset) current = l.id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/90 shadow-sm backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-10 2xl:px-16">
          <Link to="/" className="shrink-0">
            <img src="/images/logo.webp" alt="Weighing Technology Xpert" width="300" height="133" decoding="async" className="h-11 w-auto sm:h-12 lg:h-14" />
          </Link>

          <nav className="hidden items-center gap-8 xl:gap-10 lg:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={anchor(l.id)}
                className={`relative py-2 text-sm font-medium transition-colors hover:text-brand ${
                  active === l.id ? "text-brand" : "text-ink"
                }`}
              >
                {l.label}
                {active === l.id && (
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded bg-brand" />
                )}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-full border border-brand/30 px-5 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand-soft"
            >
              <LogIn className="h-4 w-4" />
              Login
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="rounded-lg p-2 text-ink hover:bg-brand-soft lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 z-[60] lg:hidden ${open ? "" : "pointer-events-none"}`}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
            <Link to="/" onClick={() => setOpen(false)}>
              <img src="/images/logo.webp" alt="Weighing Technology Xpert" width="300" height="133" loading="lazy" decoding="async" className="h-10 w-auto" />
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="rounded-lg p-2 text-ink hover:bg-brand-soft"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-4">
            {links.map((l) => (
              <a
                key={l.id}
                href={anchor(l.id)}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-slate-100 py-3.5 text-[15px] font-medium ${
                  active === l.id ? "text-brand" : "text-ink"
                }`}
              >
                {l.label}
                <ArrowRight className="h-4 w-4 opacity-40" />
              </a>
            ))}
          </nav>

          <div className="grid gap-3 border-t border-slate-100 p-5">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 rounded-full border border-brand/30 px-4 py-3 text-sm font-semibold text-brand"
            >
              <LogIn className="h-4 w-4" />
              Login
            </Link>
            <Link
              to="/signup"
              className="flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-semibold text-white"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
