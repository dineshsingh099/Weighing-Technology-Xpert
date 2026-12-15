import { Card, DataTable, SearchBar } from "../../components/ui";

const columns = [
  "RST No.",
  "Vehicle No.",
  "Party Name",
  "Item",
  "Gross",
  "Gross Date / Time",
];

export default function Pending() {
  return (
    <Card>
      <SearchBar placeholder="Search vehicle or RST" />
      <DataTable columns={columns} empty="No pending weighments" />
    </Card>
  );
}
