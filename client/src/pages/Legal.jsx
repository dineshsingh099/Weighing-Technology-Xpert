import { Link } from "react-router-dom";
import { ShieldCheck, FileText, ArrowRight } from "lucide-react";

const privacySections = [
  {
    title: "Introduction",
    paras: [
      "Weighing Technology Xpert (“WTX”, “we”, “us” or “our”) provides weighbridge software and related services. This Privacy Policy explains what information we collect, how we use it and the choices you have.",
      "By creating an account or using our website and software, you agree to the practices described here.",
    ],
  },
  {
    title: "Information we collect",
    paras: ["We collect only the information needed to run your account:"],
    items: [
      "Account details such as your name, company name, email address, phone number and password.",
      "Technical details such as device or licence identifiers, software version and sign-in times, used to keep your account secure.",
      "Messages you send us through enquiry and contact forms.",
    ],
  },
  {
    title: "Information we do not collect",
    paras: [
      "Your billing, weighment and company data stays on your own computer. This includes weights, vehicle numbers, party and driver names, bills, slips and reports.",
      "We do not upload or store this data on our servers.",
    ],
  },
  {
    title: "How we use your information",
    items: [
      "To create and manage your account and let you sign in.",
      "To send important notices such as security alerts and service updates.",
      "To answer your enquiries and provide technical support.",
      "To maintain, secure and improve our website and software.",
    ],
  },
  {
    title: "Your data on your computer",
    paras: [
      "Because your records are stored only on your computer, you are responsible for keeping it secure and keeping backups, preferably on a separate drive.",
    ],
  },
  {
    title: "Sharing of information",
    paras: ["We do not sell your personal information. We share it only in these limited cases:"],
    items: [
      "With payment and hosting providers who process data on our behalf to run the service.",
      "When required by law, court order or a valid request from a public authority.",
      "To protect our rights, our users or the security of our services.",
    ],
  },
  {
    title: "Payments",
    paras: [
      "Payments are handled by third-party payment gateways. We do not store your card, UPI or bank details on our servers.",
    ],
  },
  {
    title: "Data retention",
    paras: [
      "We keep account information for as long as your account is active and for a reasonable period afterwards to meet legal, tax and accounting duties. You can ask us to delete your account at any time.",
    ],
  },
  {
    title: "Security",
    paras: [
      "We use reasonable technical and organisational measures to protect the information we hold. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    title: "Your rights",
    paras: [
      "Subject to applicable law, including the Digital Personal Data Protection Act, 2023, you may ask to access, correct or delete your personal information, or withdraw your consent. To make a request, contact us using the details below.",
    ],
  },
  {
    title: "Cookies",
    paras: [
      "Our website uses only the basic storage needed to work properly. We do not use cookies to track you across other websites.",
    ],
  },
  {
    title: "Changes to this policy",
    paras: [
      "We may update this Privacy Policy from time to time. The latest version will always be available on this page with its updated date.",
    ],
  },
  {
    title: "Contact us",
    paras: [
      "For any questions about this policy, write to info@vehicleweightbridge.com or call +91 98765 43210.",
    ],
  },
];

const termsSections = [
  {
    title: "Acceptance of terms",
    paras: [
      "These Terms & Conditions form an agreement between you and Weighing Technology Xpert (“WTX”, “we”, “us” or “our”). By creating an account or using our website or software, you agree to be bound by them. If you do not agree, please do not use our services.",
    ],
  },
  {
    title: "Our service",
    paras: [
      "WTX provides weighbridge software that helps you record vehicle weighments, print slips and create reports, along with an online account used for sign-in and account management. We provide software only. We do not sell, install, calibrate or repair weighbridges, indicators or other hardware.",
    ],
  },
  {
    title: "Your account",
    items: [
      "You must provide accurate information when you register and keep it up to date.",
      "You are responsible for keeping your password confidential and for all activity under your account.",
      "Tell us immediately if you suspect unauthorised use of your account.",
    ],
  },
  {
    title: "Your data and responsibilities",
    paras: [
      "Your weighment data is stored on your own computer and is not sent to our servers. You own this data and are responsible for backing it up and keeping it secure.",
      "You are also responsible for the accuracy of the information you enter, for keeping your weighbridge, indicator and sensors properly calibrated, and for following all weights and measures, legal metrology and other laws that apply to your business.",
    ],
  },
  {
    title: "Acceptable use",
    paras: ["You agree not to:"],
    items: [
      "Copy, resell, sub-license or share the software or your account with anyone outside your organisation.",
      "Reverse engineer, decompile or attempt to bypass licence or access checks.",
      "Use the service for any unlawful purpose or in a way that harms others.",
      "Interfere with or attempt to disrupt our website, servers or services.",
    ],
  },
  {
    title: "Intellectual property",
    paras: [
      "The software, logo, design and all related content belong to WTX or its licensors. We grant you a limited, non-exclusive, non-transferable licence to use the software while your account is active, for your own business. No other rights are given.",
    ],
  },
  {
    title: "Support and availability",
    paras: [
      "We aim to provide reliable software and timely support, but we do not promise that the service will be uninterrupted or error-free. Updates, maintenance and changes may be made from time to time.",
    ],
  },
  {
    title: "Disclaimer",
    paras: [
      "The service is provided “as is” and “as available”. To the fullest extent permitted by law, we disclaim all warranties, whether express or implied, including fitness for a particular purpose.",
    ],
  },
  {
    title: "Limitation of liability",
    paras: [
      "To the fullest extent permitted by law, WTX will not be liable for any indirect, incidental or consequential loss, including loss of profit, business or data, arising from your use of the service. Our total liability for any claim will not exceed the fees you paid us in the twelve months before the claim.",
    ],
  },
  {
    title: "Termination",
    paras: [
      "You may stop using the service at any time. We may suspend or end your access if you break these terms or if your account is misused. Sections that by their nature should continue, such as ownership, disclaimers and liability, will survive termination.",
    ],
  },
  {
    title: "Governing law",
    paras: [
      "These terms are governed by the laws of India. Any dispute will be subject to the exclusive jurisdiction of the courts of the city in India where our registered office is located.",
    ],
  },
  {
    title: "Changes to these terms",
    paras: [
      "We may update these terms from time to time. Continued use of the service after a change means you accept the updated terms.",
    ],
  },
  {
    title: "Contact us",
    paras: [
      "For any questions about these terms, write to info@vehicleweightbridge.com or call +91 98765 43210.",
    ],
  },
];

function LegalPage({ icon: Icon, title, intro, sections, otherLabel, otherTo }) {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-brand-soft/60 pb-10 pt-28 sm:pt-32">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-light/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-xs font-semibold text-brand sm:text-sm">
            <Icon className="h-4 w-4" />
            Legal
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-slate-500">Last updated: December 2026</p>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-slate-600">{intro}</p>
        </div>
      </section>

      <section className="bg-white pb-16 pt-6 sm:pb-20">
        <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-4 sm:px-6 lg:grid-cols-[250px_1fr] lg:gap-14 lg:px-10">
          <aside className="hidden lg:block">
            <nav className="sticky top-28 space-y-0.5 border-l border-slate-200">
              {sections.map((s, i) => (
                <a
                  key={s.title}
                  href={`#s${i + 1}`}
                  className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[13px] font-medium text-slate-500 transition hover:border-brand hover:text-brand"
                >
                  {i + 1}. {s.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="max-w-3xl">
            {sections.map((s, i) => (
              <div key={s.title} id={`s${i + 1}`} className="scroll-mt-28 border-b border-slate-100 py-7 first:pt-2">
                <h2 className="text-lg font-bold sm:text-xl">
                  {i + 1}. {s.title}
                </h2>
                {s.paras &&
                  s.paras.map((p) => (
                    <p key={p} className="mt-3 text-[15px] leading-7 text-slate-600">
                      {p}
                    </p>
                  ))}
                {s.items && (
                  <ul className="mt-3 space-y-2.5">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-[15px] leading-7 text-slate-600">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        {it}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl bg-brand-soft/70 p-6 sm:flex-row sm:items-center">
              <p className="text-sm font-semibold">Also read our {otherLabel}</p>
              <Link
                to={otherTo}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
              >
                {otherLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Privacy() {
  return (
    <LegalPage
      icon={ShieldCheck}
      title="Privacy Policy"
      intro="Your company data stays on your own computer. We keep only your account details."
      sections={privacySections}
      otherLabel="Terms & Conditions"
      otherTo="/terms"
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      icon={FileText}
      title="Terms & Conditions"
      intro="Please read these terms carefully. They explain how you may use WTX software, and what we each are responsible for."
      sections={termsSections}
      otherLabel="Privacy Policy"
      otherTo="/privacy"
    />
  );
}
