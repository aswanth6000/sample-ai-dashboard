import { Badge } from "@/components/ui/badge";

export function IntentItem({ label, count }: { label: string; count: number }) {
  return (
    <div className="flex items-center justify-between rounded-md border p-2 text-sm">
      <span>{label}</span>
      <Badge>{count}</Badge>
    </div>
  );
}
