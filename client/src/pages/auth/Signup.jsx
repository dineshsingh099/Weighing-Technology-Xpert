import { useState } from "react";
import { Link } from "react-router-dom";
import { User, Building2, Mail, Phone, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import AuthLayout, { Field } from "./AuthLayout.jsx";

export default function Signup() {
  const [show, setShow] = useState(false);

  const eye = (
    <button
      type="button"
      onClick={() => setShow(!show)}
      aria-label={show ? "Hide password" : "Show password"}
      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand"
    >
      {show ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
    </button>
  );

  const [msg, setMsg] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const f = e.currentTarget.elements;
    if (f.password.value !== f.confirm.value) return setMsg("Passwords do not match.");
    setMsg("Account service is not connected yet. Please contact info@vehicleweightbridge.com.");
  };

  return (
    <AuthLayout wide title="Create your account" subtitle="Fill in your details to get started.">
      <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Full name" icon={User} id="name" required placeholder="Your full name" autoComplete="name" />
        <Field
          label="Company"
          required
          icon={Building2}
          id="company"
          placeholder="Company name"
          autoComplete="organization"
        />
        <Field
          label="Email"
          icon={Mail}
          id="email"
          required
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
        />
        <Field
          label="Phone"
          icon={Phone}
          id="phone"
          required
          pattern="[+0-9 \-]{10,16}"
          type="tel"
          placeholder="+91 98765 43210"
          autoComplete="tel"
        />
        <Field
          label="Password"
          icon={Lock}
          id="password"
          required
          minLength={8}
          type={show ? "text" : "password"}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          right={eye}
        />
        <Field
          label="Confirm password"
          icon={Lock}
          id="confirm"
          required
          type={show ? "text" : "password"}
          placeholder="Re-enter password"
          autoComplete="new-password"
        />

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-2.5 text-[13px] font-medium">
            <input type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-brand" />
            <span>
              I agree to the{" "}
              <Link to="/terms" target="_blank" className="font-semibold text-brand hover:underline">
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link to="/privacy" target="_blank" className="font-semibold text-brand hover:underline">
                Privacy Policy
              </Link>.
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark sm:col-span-2"
        >
          Create account
          <ArrowRight className="h-4 w-4" />
        </button>
        {msg && <p role="alert" className="text-center text-[13px] font-medium text-red-600 sm:col-span-2">{msg}</p>}
      </form>

      <p className="mt-4 text-center text-[13px] text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand hover:underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
