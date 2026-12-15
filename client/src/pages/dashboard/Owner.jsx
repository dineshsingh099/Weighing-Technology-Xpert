import { IndianRupee, Scale, Truck } from "lucide-react";
import { Card, DataTable, StatCard } from "../../components/ui";

const columns = ["Date", "Vehicles", "Net Weight", "Amount"];

export default function Owner() {
  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={IndianRupee} label="Total Revenue" value="₹0" />
        <StatCard icon={Truck} label="Total Weighments" value="0" />
        <StatCard icon={Scale} label="Total Net Weight" value="0 kg" />
      </div>

      <Card title="Daily Revenue">
        <DataTable columns={columns} empty="No revenue data available" />
      </Card>
    </div>
  );
}
