import { Truck } from "lucide-react";
import { Card, DataTable, SearchBar, StatCard } from "../../components/ui";

const columns = [
  "Vehicle No.",
  "Trips",
  "Total Net",
  "Total Charge",
  "Last Visit",
];

export default function Vehicles() {
  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Truck} label="Total Vehicles" value="0" />
      </div>
      <Card>
        <SearchBar placeholder="Search vehicle number" />
        <DataTable columns={columns} empty="No vehicles available" />
      </Card>
    </div>
  );
}
