import type { LucideIcon } from "lucide-react";

function Badges({ Icon, label, count }: {
  Icon: LucideIcon;
  label: string;
  count: number;
}) {
  return (
    <div className="flex items-center gap-1.5 bg-white border border-gold-400/30 rounded-full py-1.5 px-3 shadow-sm">
      <Icon className="w-3.5 h-3.5 text-accent-500" />
      <span className="text-[11px] font-semibold text-main">{count}+</span>
      <span className="text-[11px] text-secondary">{label}</span>
    </div>
  );
}

export default Badges;
