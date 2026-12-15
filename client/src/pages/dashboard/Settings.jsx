import { Card } from "../../components/ui";

const printers = [
  "Browser / Android print",
  "Direct ESC/P (Epson LQ-310, USB, Bluetooth, Wi-Fi)",
];

export default function Settings() {
  return (
    <Card title="Printer">
      <ul className="space-y-2">
        {printers.map((name) => (
          <li
            key={name}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          >
            <span className="font-semibold text-ink">{name}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
