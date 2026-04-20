import { useState, useEffect } from "react";
import { CheckCircle2, Brain, Zap, FileText, Trophy, BookOpen, Loader2, Activity } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";

const iconMap: Record<string, any> = {
  task_complete: CheckCircle2, quiz_complete: Trophy, flashcard_session: Brain,
  note_create: FileText, task_add: BookOpen, deck_create: Zap, upload: FileText,
};

const colorMap: Record<string, { text: string; bg: string; ring: string }> = {
  task_complete: { text: "text-accent", bg: "bg-accent/10", ring: "ring-accent/20" },
  quiz_complete: { text: "text-sun", bg: "bg-sun/10", ring: "ring-sun/20" },
  flashcard_session: { text: "text-secondary", bg: "bg-secondary/10", ring: "ring-secondary/20" },
  note_create: { text: "text-primary", bg: "bg-primary/10", ring: "ring-primary/20" },
  task_add: { text: "text-accent", bg: "bg-accent/10", ring: "ring-accent/20" },
  deck_create: { text: "text-secondary", bg: "bg-secondary/10", ring: "ring-secondary/20" },
  upload: { text: "text-rose", bg: "bg-rose/10", ring: "ring-rose/20" },
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "now";
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "1d" : `${days}d`;
}

const ActivityFeed = () => {
  const { user } = useAuth();
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetch = async () => {
      const { data } = await supabase.from("activity_log").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(6);
      if (data) setActivities(data);
      setLoading(false);
    };
    fetch();
  }, [user]);

  return (
    <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Activity className="w-3.5 h-3.5 text-accent" strokeWidth={2.25} />
            </div>
            <h3 className="text-[13px] font-semibold text-foreground tracking-tight">Recent <span className="font-display italic text-muted-foreground">activity</span></h3>
          </div>
          <div className="flex items-center gap-1.5 h-5 px-2 rounded-full bg-accent/10">
            <div className="w-1 h-1 rounded-full bg-accent animate-pulse-soft" />
            <span className="text-[9px] text-accent font-semibold font-mono uppercase tracking-wider">Live</span>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-8"><Loader2 className="w-4 h-4 animate-spin text-primary" /></div>
        ) : activities.length === 0 ? (
          <div className="text-center py-8 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center mx-auto">
              <Activity className="w-4 h-4 text-muted-foreground/50" />
            </div>
            <p className="text-[11px] text-muted-foreground">Activity will appear here</p>
          </div>
        ) : (
          <div className="space-y-1 -mx-1">
            {activities.map((activity, i) => {
              const Icon = iconMap[activity.activity_type] || FileText;
              const color = colorMap[activity.activity_type] || { text: "text-primary", bg: "bg-primary/10", ring: "ring-primary/20" };
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
                >
                  <div className={`w-8 h-8 rounded-lg ${color.bg} ring-1 ${color.ring} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-3.5 h-3.5 ${color.text}`} strokeWidth={2.25} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-foreground/90 leading-tight truncate">{activity.title}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5 truncate">{activity.description}</p>
                  </div>
                  <span className="text-[10px] text-muted-foreground/70 font-mono shrink-0">
                    {timeAgo(activity.created_at)}
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;
