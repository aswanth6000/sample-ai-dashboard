export function SentimentPill({ sentiment }: { sentiment: "Positive" | "Neutral" | "Negative" | string }) {
  const map: Record<string, { label: string; className: string }> = {
    Positive: { label: "Positive", className: "bg-blue-100 text-blue-700" },
    Neutral: { label: "Neutral", className: "bg-slate-100 text-slate-700" },
    Negative: { label: "Negative", className: "bg-rose-100 text-rose-700" },
  };
  const s = map[sentiment] ?? { label: sentiment, className: "bg-slate-100 text-slate-700" };
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${s.className}`}>{s.label}</span>;
}
