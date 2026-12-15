import { Link, useLocation } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const quick = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Benefits", href: "#benefits" },
  { label: "Contact", href: "#contact" },
];

const services = ["Weighment Software", "Overload Alerts", "Digital Records", "Weight Reports", "Local Data Backup"];

export default function Footer() {
  const { pathname } = useLocation();
  const base = pathname === "/" ? "" : "/";

  return (
    <footer className="relative overflow-hidden bg-ink text-slate-300">
      <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-brand/30 blur-3xl" />
      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 2xl:px-16 pt-12 pb-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-block rounded-2xl bg-white p-3">
              <img src="/images/logo.webp" alt="Weighing Technology Xpert" width="300" height="133" loading="lazy" decoding="async" className="h-14 w-auto" />
            </Link>
            <p className="mt-5 text-sm leading-7 text-slate-400">
              Accurate weighing and smarter management for every vehicle, every load and every record.
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white">Quick Links</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {quick.map((l) => (
                <li key={l.label}>
                  <a href={`${base}${l.href}`} className="transition hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white">Services</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold text-white">Contact Us</h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-brand-light" />
                Industrial Area, Phase 2, Your City, India
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-brand-light" />
                +91 98765 43210
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-brand-light" />
                info@vehicleweightbridge.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Weighing Technology Xpert. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
