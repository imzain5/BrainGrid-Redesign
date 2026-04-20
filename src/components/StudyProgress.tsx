import { useState, useEffect } from "react";
import { Loader2, TrendingUp, BarChart3 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";

const palettes = [
  "gradient-primary",
  "gradient-secondary",
  "gradient-accent",
  "gradient-sun",
  "gradient-warm",
];

const StudyProgress = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState<{ name: string; count: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetch = async () => {
      const [notesRes, tasksRes, decksRes] = await Promise.all([
        supabase.from("notes").select("subject").eq("user_id", user.id),
        supabase.from("planner_tasks").select("subject").eq("user_id", user.id),
        supabase.from("flashcard_decks").select("name").eq("user_id", user.id),
      ]);
      const counts: Record<string, number> = {};
      notesRes.data?.forEach((n: any) => { if (n.subject) counts[n.subject] = (counts[n.subject] || 0) + 1; });
      tasksRes.data?.forEach((t: any) => { if (t.subject) counts[t.subject] = (counts[t.subject] || 0) + 1; });
      decksRes.data?.forEach((d: any) => { if (d.name) counts[d.name] = (counts[d.name] || 0) + 1; });
      const sorted = Object.entries(counts).sort(([, a], [, b]) => b - a).slice(0, 5).map(([name, count]) => ({ name, count }));
      setSubjects(sorted);
      setLoading(false);
    };
    fetch();
  }, [user]);

  const maxCount = Math.max(...subjects.map((s) => s.count), 1);
  const totalActivity = subjects.reduce((s, sub) => s + sub.count, 0);

  return (
    <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute -top-16 -right-16 w-32 h-32 blob-bg gradient-primary animate-blob" />

      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <BarChart3 className="w-3.5 h-3.5 text-primary" strokeWidth={2.25} />
            </div>
            <h3 className="text-[13px] font-semibold text-foreground tracking-tight">Study <span className="font-display italic text-muted-foreground">progress</span></h3>
          </div>
          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-foreground/5 border border-border/60 text-foreground/70">
            {totalActivity}
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-8"><Loader2 className="w-4 h-4 animate-spin text-primary" /></div>
        ) : subjects.length === 0 ? (
          <div className="text-center py-8 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center mx-auto">
              <TrendingUp className="w-4 h-4 text-muted-foreground/50" />
            </div>
            <p className="text-[11px] text-muted-foreground">No data yet</p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {subjects.map((subject, index) => {
              const pct = Math.round((subject.count / maxCount) * 100);
              const gradient = palettes[index % palettes.length];
              return (
                <motion.div
                  key={subject.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-1.5 group cursor-pointer"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${gradient}`} />
                      <span className="text-[12px] font-medium text-foreground/80 group-hover:text-foreground transition-colors">{subject.name}</span>
                    </div>
                    <span className="text-[10px] font-mono font-semibold text-muted-foreground">{subject.count}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted/60 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1, delay: 0.2 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full ${gradient} shimmer-overlay`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyProgress;
