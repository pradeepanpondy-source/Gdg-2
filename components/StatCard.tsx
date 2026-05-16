import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  icon: Icon,
  accent = "bg-mint/15 text-mint"
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  accent?: string;
}) {
  return (
    <div className="panel rounded-lg p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink/55">{label}</p>
          <p className="mt-1 text-2xl font-black">{value}</p>
        </div>
        <span className={`grid h-11 w-11 place-items-center rounded-lg ${accent}`}>
          <Icon size={21} />
        </span>
      </div>
    </div>
  );
}
