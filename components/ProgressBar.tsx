type ProgressBarProps = {
  value: number;
  label?: string;
  tone?: "mint" | "ember" | "gold" | "plum";
};

const toneClass = {
  mint: "bg-mint",
  ember: "bg-ember",
  gold: "bg-gold",
  plum: "bg-plum"
};

export function ProgressBar({ value, label, tone = "mint" }: ProgressBarProps) {
  const width = Math.max(0, Math.min(100, value));

  return (
    <div className="space-y-2">
      {label ? (
        <div className="flex items-center justify-between text-sm font-medium text-ink/70">
          <span>{label}</span>
          <span>{width}%</span>
        </div>
      ) : null}
      <div className="h-3 overflow-hidden rounded-full bg-black/10">
        <div className={`h-full rounded-full ${toneClass[tone]}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
