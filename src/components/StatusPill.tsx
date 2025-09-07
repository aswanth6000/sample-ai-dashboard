import { Badge } from "@/components/ui/badge";

type StatusType = 
  | "Completed"
  | "Dropped"
  | "Missed"
  | "Ongoing"
  | "Connecting"
  | "Ended"
  | string;

export function StatusPill({ status }: { status: StatusType }) {
  const statusMap: Record<string, { label: string; className: string }> = {
    Completed: { label: "Completed", className: "bg-emerald-100 text-emerald-700" },
    Dropped: { label: "Dropped", className: "bg-amber-100 text-amber-700" },
    Missed: { label: "Missed", className: "bg-rose-100 text-rose-700" },
    Ongoing: { label: "Ongoing", className: "bg-emerald-100 text-emerald-700" },
    Connecting: { label: "Connecting", className: "bg-amber-100 text-amber-700" },
    Ended: { label: "Ended", className: "bg-slate-100 text-slate-700" },
  };

  const s = statusMap[status] ?? { label: status, className: "bg-slate-100 text-slate-700" };

  return (
    <Badge className={s.className}>
      {s.label}
    </Badge>
  );
}
