import { useEffect, useRef, useState } from "react";
import {
  Building2,
  ChevronDown,
  FileDown,
  IndianRupee,
  Package,
  Pencil,
  Printer,
  RotateCcw,
  Scale,
  Truck,
  X,
} from "lucide-react";
import {
  Card,
  DataTable,
  Field,
  SearchBar,
  btnGhost,
  btnPrimary,
  inputClass,
} from "../../components/ui";

const slipCss = `
.slip{width:148mm;height:210mm;box-sizing:border-box;padding:6mm;background:#fff;color:#000;font-family:Arial,Helvetica,sans-serif}
.slip *{box-sizing:border-box}
.slip-frame{height:100%;border:0.6mm solid #000;padding:9mm 8mm;display:flex;flex-direction:column}
.slip-title{text-align:center;font-weight:800;font-size:9.5mm;letter-spacing:.4mm;line-height:1.1}
.slip-sub{text-align:center;font-weight:700;font-size:4.8mm;margin-top:2.5mm}
.slip-rule{border-top:0.4mm solid #000;margin:6mm 0}
.slip-block{display:flex;flex-direction:column;gap:4.5mm}
.slip-row{display:grid;grid-template-columns:38mm 6mm 1fr;align-items:baseline;font-size:5.4mm;font-weight:700;line-height:1.2}
.slip-dt{display:flex;justify-content:space-between;font-size:4.6mm;font-weight:600}
.slip-net{font-size:6.4mm}
`;

const infoFields = [
  { label: "Vehicle No.", icon: Truck, placeholder: "RJ 36 GB 1527" },
  { label: "Party Name", icon: Building2, placeholder: "Enter party name" },
  { label: "Item", icon: Package, placeholder: "Enter item" },
  { label: "Charge (₹)", icon: IndianRupee, placeholder: "0", type: "number" },
];

const emptySlip = {
  rst: "",
  vehicle: "",
  party: "",
  item: "",
  gross: "",
  grossDate: "",
  grossTime: "",
  tare: "",
  tareDate: "",
  tareTime: "",
  net: "",
  charge: "",
};

const summaryColumns = [
  "RST No.",
  "Vehicle No.",
  "Party Name",
  "Item",
  "Net Weight",
  "Charge",
];

const identityRows = (d) => [
  ["RST NO.", d.rst],
  ["VEHICLE NO.", d.vehicle],
  ["PARTY NAME", d.party],
  ["ITEM", d.item],
];

function Slip({ d }) {
  return (
    <div className="slip">
      <div className="slip-frame">
        <div className="slip-title">OM DHARMKANTA</div>
        <div className="slip-sub">JHALA KI CHOKI, BAR</div>
        <div className="slip-rule" />
        <div className="slip-block">
          {identityRows(d).map(([k, v]) => (
            <div className="slip-row" key={k}>
              <span>{k}</span>
              <span>-</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
        <div className="slip-rule" />
        <div className="slip-block">
          <div className="slip-row">
            <span>GROSS</span>
            <span>:</span>
            <span>{d.gross} KG</span>
          </div>
          <div className="slip-dt">
            <span>DATE - {d.grossDate}</span>
            <span>TIME : {d.grossTime}</span>
          </div>
          <div className="slip-row">
            <span>TARE</span>
            <span>:</span>
            <span>{d.tare} KG</span>
          </div>
          <div className="slip-dt">
            <span>DATE - {d.tareDate}</span>
            <span>TIME : {d.tareTime}</span>
          </div>
          <div className="slip-row slip-net">
            <span>NET</span>
            <span>:</span>
            <span>{d.net} KG</span>
          </div>
        </div>
        <div className="slip-rule" />
        <div className="slip-row">
          <span>CHARGE</span>
          <span>-</span>
          <span>{d.charge}</span>
        </div>
      </div>
    </div>
  );
}

const A5_W = 559;
const A5_H = 794;

function ScaledSlip({ data, max }) {
  const [scale, setScale] = useState(max);

  useEffect(() => {
    const fit = () => setScale(Math.min(max, (window.innerWidth - 64) / A5_W));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [max]);

  return (
    <div
      className="overflow-hidden bg-white shadow ring-1 ring-slate-300"
      style={{ width: A5_W * scale, height: A5_H * scale }}
    >
      <div
        style={{
          width: A5_W,
          height: A5_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        <Slip d={data} />
      </div>
    </div>
  );
}

function ManualWeightDialog({ value, onChange, onSubmit, onClose }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/70 p-3 pt-[20vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Manual weight"
      onClick={onClose}
    >
      <form
        onSubmit={onSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[340px] rounded-2xl bg-white p-4 shadow-xl"
      >
        <label className="block">
          <span className="mb-1 block text-[13px] font-semibold text-ink">
            Weight (kg)
          </span>
          <div className="relative">
            <Scale className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
            <input
              autoFocus
              type="number"
              inputMode="numeric"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="0"
              className={inputClass}
            />
          </div>
        </label>
      </form>
    </div>
  );
}

export default function Dashboard() {
  const [manualOpen, setManualOpen] = useState(false);
  const [manualWeight, setManualWeight] = useState("");
  const [manual, setManual] = useState(null);
  const formRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (manualOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          setManualOpen(false);
        } else if (e.key === "F5") {
          e.preventDefault();
        }
        return;
      }
      if (e.key === "F1") {
        e.preventDefault();
        const vehicle = formRef.current?.querySelector("input");
        vehicle?.focus({ preventScroll: true });
        vehicle?.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (e.key === "F2") {
        e.preventDefault();
        searchRef.current?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (e.key === "F5") {
        e.preventDefault();
        setManualOpen(true);
      } else if (e.key === "Escape") {
        e.preventDefault();
        formRef.current?.reset();
        if (searchRef.current) searchRef.current.value = "";
        setManual(null);
        formRef.current?.querySelector("input")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [manualOpen]);

  const applyManual = (e) => {
    e.preventDefault();
    if (!(Number(manualWeight) > 0)) return;
    setManual({ weight: manualWeight });
    setManualOpen(false);
  };

  const handleFormKeyDown = (e) => {
    const el = e.target;
    if (el.tagName !== "INPUT" && el.tagName !== "SELECT") return;
    const boxes = Array.from(e.currentTarget.querySelectorAll("input, select"));
    const i = boxes.indexOf(el);
    if (e.key === "Enter") {
      e.preventDefault();
      boxes[i + 1]?.focus();
    } else if (
      e.key === "Backspace" &&
      (el.tagName === "SELECT" || el.value === "")
    ) {
      e.preventDefault();
      boxes[i - 1]?.focus();
    }
  };

  return (
    <>
      <style>{slipCss}</style>

      <SearchBar
        inputRef={searchRef}
        placeholder="Search vehicle, RST, party or date (F2)"
      />

      <div className="mt-3 grid gap-3 xl:grid-cols-5">
        <div className="space-y-3 xl:col-span-3">
          <section className="overflow-hidden rounded-2xl bg-ink shadow-lg ring-1 ring-white/10">
            <div className="border-b border-white/10 px-4 py-2.5">
              <p className="text-xs font-semibold text-white/60">
                Weighbridge Indicator
              </p>
            </div>
            <div className="flex items-end justify-center gap-2 px-4 py-5">
              <span className="font-mono text-5xl font-extrabold tabular-nums leading-none text-orange-400 sm:text-6xl">
                00000
              </span>
              <span className="pb-1 text-lg font-bold text-orange-300">kg</span>
            </div>
            <div className="grid grid-cols-3 border-t border-white/10">
              {["Gross", "Tare", "Net"].map((label) => (
                <div
                  key={label}
                  className="min-w-0 border-r border-white/10 px-1.5 py-2 text-center last:border-r-0"
                >
                  <p className="text-xs font-semibold text-white/60">{label}</p>
                  <p className="truncate font-mono text-sm font-bold tabular-nums text-white">
                    0 kg
                  </p>
                </div>
              ))}
            </div>
          </section>

          <form
            ref={formRef}
            onSubmit={(e) => e.preventDefault()}
            onKeyDown={handleFormKeyDown}
            className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-ink">Weighment Entry</h2>
              <span className="text-[11px] font-medium text-slate-400">
                F1: Vehicle | F2: Search | F5: Manual weight | Esc: Clear
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              RST number, date and time are added automatically.
            </p>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {infoFields.map((f) => (
                <Field key={f.label} {...f} />
              ))}
            </div>

            <div className="mt-3">
              <label className="block min-w-0">
                <span className="mb-1 block text-[13px] font-semibold text-ink">
                  Weighment
                </span>
                <div className="relative">
                  <Scale className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
                  <select
                    defaultValue=""
                    className={`${inputClass} cursor-pointer appearance-none normal-case`}
                  >
                    <option value="" disabled>
                      Select Gross or Tare
                    </option>
                    <option value="gross">Gross</option>
                    <option value="tare">Tare</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
                </div>
              </label>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setManualOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-100"
              >
                <Pencil className="h-3.5 w-3.5" />
                Manual weight (F5)
              </button>
              {manual && (
                <span className="inline-flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
                  Manual weight: {Number(manual.weight).toLocaleString("en-IN")} kg
                  <button
                    type="button"
                    onClick={() => setManual(null)}
                    aria-label="Remove manual weight"
                    className="rounded p-0.5 hover:bg-amber-200"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              )}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button type="submit" className={btnPrimary}>
                <Printer className="h-4 w-4" />
                Save &amp; Print
              </button>
              <button type="button" className={btnGhost}>
                <FileDown className="h-4 w-4" />
                Save PDF
              </button>
              <button
                type="reset"
                onClick={() => setManual(null)}
                className={btnGhost}
              >
                <RotateCcw className="h-4 w-4" />
                New Entry
              </button>
            </div>
          </form>
        </div>

        <Card
          title="Slip Preview"
          subtitle="A5 portrait, black and white."
          className="xl:col-span-2"
        >
          <div className="flex justify-center">
            <ScaledSlip data={emptySlip} max={0.62} />
          </div>
        </Card>
      </div>

      <Card
        title="Summary"
        className="mt-3"
        action={
          <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">
            Day Shift
          </span>
        }
      >
        <DataTable columns={summaryColumns} empty="No records available" />
      </Card>

      {manualOpen && (
        <ManualWeightDialog
          value={manualWeight}
          onChange={setManualWeight}
          onSubmit={applyManual}
          onClose={() => setManualOpen(false)}
        />
      )}
    </>
  );
}
