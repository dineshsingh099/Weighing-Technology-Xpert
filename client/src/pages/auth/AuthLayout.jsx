import { Link } from "react-router-dom";
import { ArrowLeft, Target, Activity, HardDrive } from "lucide-react";

const status = [
  { icon: Target, title: "Accurate Weight", note: "Exact gross, tare, net" },
  { icon: Activity, title: "Live Monitoring", note: "RS232 indicator", live: true },
  { icon: HardDrive, title: "Local Data Storage", note: "Saved on your computer" },
];

export default function AuthLayout({ title, subtitle, wide = false, children }) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-brand-soft/40 px-4 py-6 sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand-light/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[460px] w-[460px] rounded-full bg-brand/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 left-[8%] h-72 w-72 rounded-full bg-orange-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -top-24 right-[10%] h-56 w-56 rounded-full bg-orange-200/30 blur-3xl" />

      <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(var(--color-brand-soft)_1px,transparent_1px),linear-gradient(90deg,var(--color-brand-soft)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,transparent_25%,black_85%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(var(--color-brand-light)_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-2.5 opacity-60 [background-image:repeating-linear-gradient(90deg,var(--color-brand-light)_0,var(--color-brand-light)_1px,transparent_1px,transparent_12px)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-5 opacity-70 [background-image:repeating-linear-gradient(90deg,var(--color-brand)_0,var(--color-brand)_1px,transparent_1px,transparent_60px)]" />

      <img
        src="/images/truck.webp"
        alt=""
        aria-hidden="true"
        width="1280"
        height="720"
        decoding="async"
        fetchpriority="low"
        className="pointer-events-none absolute bottom-0 right-0 w-full max-w-[980px] select-none object-cover opacity-[0.07] mix-blend-multiply grayscale contrast-125 [mask-image:linear-gradient(to_top,black_30%,transparent_95%)]"
      />

      <Link
        to="/"
        className="relative z-10 mb-4 inline-flex items-center gap-2 self-start text-sm font-semibold text-slate-600 transition hover:text-brand sm:absolute sm:left-8 sm:top-8 sm:mb-0"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to home
      </Link>

      <div className="absolute left-8 top-1/2 hidden w-56 -translate-y-1/2 -rotate-3 xl:block 2xl:left-20">
        <div className="float-slow rounded-2xl bg-ink p-4 font-mono text-sm text-orange-400 shadow-2xl shadow-ink/30 ring-1 ring-white/10">
          <div className="mb-3 flex items-center justify-between font-sans text-xs font-semibold text-white/60">
            <span>Live weight</span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Live
            </span>
          </div>
          <p className="flex justify-between"><span>Gross</span><span>42.80 t</span></p>
          <p className="mt-1 flex justify-between"><span>Tare</span><span>16.20 t</span></p>
          <p className="mt-1 flex justify-between font-bold text-orange-300"><span>Net</span><span>26.60 t</span></p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-orange-500 to-amber-300" />
          </div>
        </div>
      </div>

      <div className="absolute right-8 top-1/2 hidden w-60 -translate-y-1/2 rotate-3 xl:block 2xl:right-20">
        <div className="float-slower space-y-3 rounded-2xl bg-white/80 p-4 shadow-2xl shadow-brand/10 ring-1 ring-white backdrop-blur">
          {status.map((s) => (
            <div key={s.title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <s.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-bold leading-tight">{s.title}</p>
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  {s.live && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />}
                  {s.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`relative w-full ${
          wide ? "max-w-xl" : "max-w-md"
        } rounded-3xl bg-white/80 p-5 shadow-[0_24px_70px_-20px_rgba(59,31,216,0.35)] ring-1 ring-white/70 backdrop-blur-xl sm:p-6`}
      >
        <div className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-gradient-to-r from-brand-dark via-brand to-orange-500" />
        <div className="text-center">
          <Link to="/" className="mb-2 inline-block">
            <img src="/images/logo.webp" alt="Weighing Technology Xpert" width="300" height="133" decoding="async" className="mx-auto h-12 w-auto sm:h-14" />
          </Link>
          <h1 className="text-xl font-extrabold sm:text-2xl">{title}</h1>
          <p className="mt-1 text-[13px] text-slate-500">{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

export function Field({ label, icon: Icon, right, optional, ...props }) {
  return (
    <div>
      <label htmlFor={props.id} className="mb-1 block text-[13px] font-semibold">
        {label}
        {optional && <span className="font-normal text-slate-400"> (optional)</span>}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
        <input
          {...props}
          className={`w-full rounded-xl border bg-slate-50/70 py-2.5 pl-11 text-sm font-medium outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 ${
            right ? "pr-11" : "pr-4"
          } border-slate-200`}
        />
        {right}
      </div>
    </div>
  );
}
