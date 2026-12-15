import { Link } from "react-router-dom";
import { ArrowLeft, Phone } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-gradient-to-br from-white via-white to-brand-soft/60 px-4 pb-16 pt-28 sm:px-6">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-light/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(var(--color-brand-light)_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative mx-auto max-w-xl text-center">
        <p className="bg-gradient-to-r from-brand-dark via-brand to-orange-500 bg-clip-text text-8xl font-extrabold leading-none tracking-tight text-transparent sm:text-9xl">
          404
        </p>
        <h1 className="mt-5 text-2xl font-bold sm:text-3xl">This weighbridge is out of range</h1>
        <p className="mt-3 text-[15px] leading-7 text-slate-600">
          The page you are looking for does not exist or has been moved. Let us take you back on the scale.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <a
            href="/#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand/40 bg-white/70 px-7 py-3.5 text-sm font-semibold text-brand transition hover:bg-brand-soft sm:w-auto"
          >
            <Phone className="h-4 w-4" />
            Contact support
          </a>
        </div>
      </div>
    </section>
  );
}
