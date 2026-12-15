import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowRight, ArrowLeft } from "lucide-react";
import AuthLayout, { Field } from "./AuthLayout.jsx";

export default function ForgotPassword() {
  const [msg, setMsg] = useState("");
  const submit = (e) => {
    e.preventDefault();
    setMsg("Account service is not connected yet. Please contact info@vehicleweightbridge.com.");
  };

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your registered email and we will send you a link to reset it."
    >
      <form onSubmit={submit} className="mt-6 space-y-4">
        <Field
          label="Email address"
          icon={Mail}
          id="email"
          required
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
        />
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
        >
          Send reset link
          <ArrowRight className="h-4 w-4" />
        </button>
        {msg && <p role="alert" className="text-center text-[13px] font-medium text-red-600">{msg}</p>}
      </form>

      <p className="mt-5 text-center text-[13px] text-slate-500">
        <Link to="/login" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to login
        </Link>
      </p>
    </AuthLayout>
  );
}
