import { LucideIcon, TrendingUp, TrendingDown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down";
  gradient?: "primary" | "accent" | "warm" | "sun" | "secondary";
  index?: number;
  sparkline?: number[];
}

const gradientClasses: Record<string, string> = {
  primary: "gradient-primary",
  accent: "gradient-accent",
  warm: "gradient-warm",
  sun: "gradient-sun",
  secondary: "gradient-secondary",
};

const StatCard = ({ icon: Icon, label, value, change, trend, gradient = "primary", index = 0, sparkline }: StatCardProps) => {
  const gradientClass = gradientClasses[gradient];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group relative"
    >
      <div className="relative glass-card rounded-2xl p-5 overflow-hidden h-full transition-all duration-300 hover:shadow-float">
        {/* Corner glow on hover */}
        <div className={`absolute -top-16 -right-16 w-32 h-32 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-3xl ${gradientClass}`} />

        {/* Subtle top highlight gradient */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

        <div className="relative flex items-start justify-between gap-3">
          <div className="space-y-2 min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="text-[10px] text-muted-foreground/70 font-mono font-semibold uppercase tracking-[0.14em]">
                {label}
              </p>
            </div>

            <p className="text-3xl font-semibold text-foreground tracking-tight leading-none font-display">
              {value}
            </p>

            {change && (
              <div className="flex items-center gap-1.5 pt-1">
                <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md ${
                  trend === 'up' ? 'bg-accent/10 text-accent' : 'bg-destructive/10 text-destructive'
                }`}>
                  {trend === 'up' ? (
                    <TrendingUp className="w-2.5 h-2.5" strokeWidth={2.5} />
                  ) : (
                    <TrendingDown className="w-2.5 h-2.5" strokeWidth={2.5} />
                  )}
                  <span className="text-[10px] font-semibold font-mono">
                    {change}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className={`w-10 h-10 rounded-xl ${gradientClass} flex items-center justify-center inner-highlight shrink-0 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-400`}>
            <Icon className="w-4 h-4 text-white" strokeWidth={2.25} />
          </div>
        </div>

        {/* Sparkline placeholder / bottom accent */}
        <div className="relative mt-4 h-1 bg-border/60 rounded-full overflow-hidden">
          <motion.div
            className={`absolute inset-y-0 left-0 rounded-full ${gradientClass}`}
            initial={{ width: 0 }}
            animate={{ width: trend === 'up' ? '65%' : '35%' }}
            transition={{ duration: 1, delay: 0.3 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
