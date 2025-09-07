import { Badge } from "@/components/ui/badge";

export function IssueItem({ label, count }: { label: string; count: number }) {
  return (
    <div className="flex items-center justify-between rounded-md border p-2 text-sm">
      <span>{label}</span>
      <Badge variant="destructive">{count}</Badge>
    </div>
  );
}
