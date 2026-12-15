import { Search } from "lucide-react";

export const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-11 pr-4 text-sm font-medium uppercase text-ink outline-none transition placeholder:font-normal placeholder:normal-case placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

export const plainInputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm font-medium text-ink outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

export const btnPrimary =
  "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark";

export const btnGhost =
  "inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50";

export const btnChip =
  "rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-brand hover:text-brand";

const tableHead =
  "border-b border-r border-slate-300 px-3 py-2.5 whitespace-nowrap last:border-r-0";

export function Card({ title, subtitle, action, className = "", children }) {
  return (
    <section
      className={`rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 ${className}`}
    >
      {(title || action) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            {title && <h2 className="text-base font-bold text-ink">{title}</h2>}
            {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      {Icon && (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <Icon className="h-5 w-5" />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-500">{label}</p>
        <p className="truncate text-lg font-extrabold tabular-nums text-ink">
          {value}
        </p>
      </div>
    </div>
  );
}

export function DataTable({ columns, empty }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-slate-300">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-slate-100 text-[13px] font-semibold text-slate-600">
            {columns.map((label) => (
              <th key={label} className={tableHead}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td
              colSpan={columns.length}
              className="px-3 py-8 text-center text-xs text-slate-400"
            >
              {empty}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function SearchBar({ placeholder, inputRef }) {
  return (
    <div className="flex gap-2">
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          className={inputClass}
        />
      </div>
      <button
        type="button"
        className="shrink-0 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
      >
        Search
      </button>
    </div>
  );
}

export function Field({ label, icon: Icon, placeholder, type = "text" }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1 block text-[13px] font-semibold text-ink">{label}</span>
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
        )}
        <input
          type={type}
          placeholder={placeholder}
          className={`${inputClass} ${Icon ? "" : "pl-4"}`}
        />
      </div>
    </label>
  );
}
