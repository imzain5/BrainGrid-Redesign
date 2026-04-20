import { useState, useEffect } from "react";
import StatCard from "@/components/StatCard";
import ActivityFeed from "@/components/ActivityFeed";
import QuickActions from "@/components/QuickActions";
import StudyProgress from "@/components/StudyProgress";
import AIChat from "@/components/AIChat";
import { Brain, Clock, Target, Zap, ArrowRight, Calendar, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const displayName = user?.user_metadata?.display_name || user?.email?.split("@")[0] || "there";

  const [stats, setStats] = useState({ uploads: 0, notes: 0, quizAvg: 0, tasks: 0, tasksDone: 0 });
  const [upcomingTasks, setUpcomingTasks] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchStats = async () => {
      const [uploadsRes, notesRes, quizRes, tasksRes] = await Promise.all([
        supabase.from("uploads").select("id", { count: "exact", head: true }).eq("user_id", user.id),
        supabase.from("notes").select("id", { count: "exact", head: true }).eq("user_id", user.id),
        supabase.from("quiz_results").select("score, total_questions").eq("user_id", user.id),
        supabase.from("planner_tasks").select("*").eq("user_id", user.id).order("scheduled_time"),
      ]);
      const quizResults = quizRes.data || [];
      const quizAvg = quizResults.length > 0
        ? Math.round(quizResults.reduce((sum: number, r: any) => sum + (r.score / r.total_questions) * 100, 0) / quizResults.length)
        : 0;
      const allTasks = tasksRes.data || [];
      const today = new Date().toISOString().split("T")[0];
      const todayTasks = allTasks.filter((t: any) => t.task_date === today);
      const upcoming = allTasks.filter((t: any) => !t.done).slice(0, 3);
      setStats({ uploads: uploadsRes.count || 0, notes: notesRes.count || 0, quizAvg, tasks: todayTasks.length, tasksDone: todayTasks.filter((t: any) => t.done).length });
      setUpcomingTasks(upcoming);
    };
    fetchStats();
  }, [user]);

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? "Good morning" : currentHour < 17 ? "Good afternoon" : "Good evening";
  const dayOfWeek = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const dateStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto relative">
      {/* Editorial hero */}
      <motion.section
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div className="flex items-baseline gap-2 mb-2 text-[10px] text-muted-foreground/70 font-mono uppercase tracking-[0.2em]">
          <div className="h-1 w-1 rounded-full bg-primary" />
          <span>{dayOfWeek} · {dateStr}</span>
          <span className="text-border-strong">/</span>
          <span>{greeting.toLowerCase()}</span>
        </div>

        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.05] tracking-tight">
          Welcome back,{" "}
          <span className="italic text-gradient-hero">{displayName}</span>.
        </h1>

        <p className="text-muted-foreground text-sm md:text-base mt-3 max-w-2xl leading-relaxed">
          {stats.tasks > 0 ? (
            <>You've completed <span className="font-semibold text-foreground">{stats.tasksDone}</span> of <span className="font-semibold text-foreground">{stats.tasks}</span> tasks today. Keep going — a little every day adds up.</>
          ) : stats.notes > 0 ? (
            <>Your library has <span className="font-semibold text-foreground">{stats.notes}</span> notes and <span className="font-semibold text-foreground">{stats.uploads}</span> uploads. Ready for today's session?</>
          ) : (
            <>Let's get started. Upload a document and your AI study space comes alive.</>
          )}
        </p>

        {/* Chips */}
        <div className="flex items-center gap-2 mt-5 flex-wrap">
          <button
            onClick={() => navigate("/planner")}
            className="flex items-center gap-2 h-8 px-3 rounded-full bg-background/80 hover:bg-background border border-border hover:border-border-strong text-[11px] text-foreground transition-all hover:shadow-soft group"
          >
            <Calendar className="w-3 h-3 text-primary" strokeWidth={2.5} />
            <span className="font-medium">Today's plan</span>
            <ArrowRight className="w-2.5 h-2.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button
            onClick={() => navigate("/tutor")}
            className="flex items-center gap-2 h-8 px-3 rounded-full bg-background/80 hover:bg-background border border-border hover:border-border-strong text-[11px] text-foreground transition-all hover:shadow-soft group"
          >
            <Sparkles className="w-3 h-3 text-secondary" strokeWidth={2.5} />
            <span className="font-medium">Ask the tutor</span>
            <ArrowRight className="w-2.5 h-2.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
          </button>
          <div className="hidden md:flex items-center gap-2 h-8 px-3 rounded-full bg-accent/10 text-[11px] text-accent">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-soft" />
            <span className="font-semibold font-mono uppercase tracking-wider text-[9px]">{stats.quizAvg}% quiz avg</span>
          </div>
        </div>
      </motion.section>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Clock} label="Tasks today" value={`${stats.tasksDone}/${stats.tasks}`} change={stats.tasks > 0 ? `${Math.round((stats.tasksDone / stats.tasks) * 100)}% done` : "none"} trend="up" gradient="primary" index={0} />
        <StatCard icon={Brain} label="Notes" value={String(stats.notes)} change={`${stats.uploads} uploads`} trend="up" gradient="secondary" index={1} />
        <StatCard icon={Target} label="Quiz avg" value={stats.quizAvg > 0 ? `${stats.quizAvg}%` : "—"} change={stats.quizAvg >= 80 ? "excellent" : stats.quizAvg >= 50 ? "solid" : "keep at it"} trend={stats.quizAvg >= 50 ? "up" : "down"} gradient="sun" index={2} />
        <StatCard icon={Zap} label="Uploads" value={String(stats.uploads)} change="processed" trend="up" gradient="accent" index={3} />
      </div>

      {/* Quick actions */}
      <QuickActions />

      {/* Upcoming tasks */}
      {upcomingTasks.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-5 relative overflow-hidden"
        >
          <div className="flex items-baseline justify-between mb-4">
            <div className="flex items-baseline gap-2">
              <h3 className="font-display text-xl text-foreground leading-none">
                Upcoming <span className="italic">tasks</span>
              </h3>
              <span className="text-[10px] text-muted-foreground/60 font-mono uppercase tracking-wider">
                · next up
              </span>
            </div>
            <button
              onClick={() => navigate("/planner")}
              className="text-[11px] font-semibold text-primary hover:text-primary/80 flex items-center gap-1 transition-colors"
            >
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-2.5">
            {upcomingTasks.map((task: any, i: number) => (
              <motion.button
                key={task.id}
                onClick={() => navigate("/planner")}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.06 }}
                whileHover={{ y: -2 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 hover:bg-muted border border-border/40 hover:border-border transition-all text-left group"
              >
                <div className="w-1 h-10 rounded-full gradient-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-foreground truncate">{task.topic}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5 uppercase tracking-wider font-mono truncate">
                    {task.subject} · {task.scheduled_time}
                  </p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
              </motion.button>
            ))}
          </div>
        </motion.section>
      )}

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2"
        >
          <AIChat />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-4"
        >
          <StudyProgress />
          <ActivityFeed />
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
