import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import AuthLayout, { Field } from "./AuthLayout.jsx";

export default function Login() {
  const [show, setShow] = useState(false);

  const [msg, setMsg] = useState("");
  const submit = (e) => {
    e.preventDefault();
    setMsg("Account service is not connected yet. Please contact info@vehicleweightbridge.com.");
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to manage weighments, tickets and reports.">
      <form onSubmit={submit} className="mt-5 space-y-3.5">
        <Field
          label="Email address"
          icon={Mail}
          id="email"
          required
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
        />
        <Field
          label="Password"
          icon={Lock}
          id="password"
          required
          minLength={8}
          type={show ? "text" : "password"}
          placeholder="Enter your password"
          autoComplete="current-password"
          right={
            <button
              type="button"
              onClick={() => setShow(!show)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand"
            >
              {show ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
            </button>
          }
        />

        <div className="flex items-center justify-between gap-4 text-[13px]">
          <label className="flex cursor-pointer items-center gap-2 font-medium">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-300 accent-brand" />
            Remember me
          </label>
          <Link to="/forgot-password" className="font-semibold text-brand hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
        >
          Log in
          <ArrowRight className="h-4 w-4" />
        </button>
        {msg && <p role="alert" className="text-center text-[13px] font-medium text-red-600">{msg}</p>}
      </form>

      <p className="mt-5 text-center text-[13px] text-slate-500">
        New here?{" "}
        <Link to="/signup" className="font-semibold text-brand hover:underline">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
