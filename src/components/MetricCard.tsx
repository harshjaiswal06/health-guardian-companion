import GuardianCard from "./GuardianCard";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
}

const MetricCard = ({ title, value, subtitle, icon: Icon, trend }: MetricCardProps) => {
  const trendColor = trend === "up" ? "text-success" : trend === "down" ? "text-warning" : "text-muted-foreground";

  return (
    <GuardianCard>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-2xl font-semibold text-foreground mt-1 tabular-nums tracking-tight">{value}</p>
          <p className={`text-xs mt-1 ${trendColor}`}>{subtitle}</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
        </div>
      </div>
    </GuardianCard>
  );
};

export default MetricCard;
