import { CalendarRange, FileText, IndianRupee, Truck } from "lucide-react";
import { Card, DataTable, StatCard, btnChip, plainInputClass } from "../../components/ui";

const columns = [
  "Slip No.",
  "Vehicle No.",
  "Party Name",
  "Item",
  "Net",
  "Charge",
  "Date / Time",
];

const presets = ["Current Shift", "Day Shift", "Night Shift", "Today"];

export default function ShiftReport() {
  return (
    <div className="space-y-3">
      <Card
        title="Report Period"
        subtitle="Choose the date and time range for the shift."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-[13px] font-semibold text-ink">
              From
            </span>
            <input type="datetime-local" className={plainInputClass} />
          </label>
          <label className="block">
            <span className="mb-1 block text-[13px] font-semibold text-ink">
              To
            </span>
            <input type="datetime-local" className={plainInputClass} />
          </label>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {presets.map((label) => (
            <button key={label} type="button" className={btnChip}>
              {label}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={CalendarRange} label="Period" value="-" />
        <StatCard icon={Truck} label="Total Vehicles" value="0" />
        <StatCard icon={FileText} label="Slip No. (From - To)" value="-" />
        <StatCard icon={IndianRupee} label="Total Amount" value="₹0" />
      </div>

      <Card title="Slips in this shift">
        <DataTable columns={columns} empty="No records in this period" />
      </Card>
    </div>
  );
}
