import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Sparkles, Mail, Lock, User, ArrowRight, Brain, Zap, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back!");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: displayName },
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
        toast.success("Account created! Check your email to confirm.");
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden bg-background">
      {/* Aurora backdrop */}
      <div className="absolute inset-0 bg-aurora animate-aurora-shift pointer-events-none" />
      <div className="absolute inset-0 bg-grain pointer-events-none" />

      {/* Floating blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] blob-bg gradient-primary animate-blob opacity-30 -translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] blob-bg gradient-secondary animate-blob opacity-25 translate-x-1/3 translate-y-1/3" style={{ animationDelay: '3s' }} />

      {/* LEFT — Editorial hero */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-2xl gradient-hero flex items-center justify-center inner-highlight">
            <Sparkles className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display text-2xl text-foreground">BrainGrid</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-xl space-y-6"
        >
          <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-[0.25em] flex items-center gap-2">
            <div className="h-px w-8 bg-border-strong" />
            Introducing · v2
          </div>
          <h1 className="font-display text-6xl xl:text-7xl text-foreground leading-[1] tracking-tight">
            Your mind's <br />
            <span className="italic text-gradient-hero">home screen</span>.
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed max-w-md">
            Upload any document and watch it transform into flashcards, quizzes, summaries, and a tutor that actually knows your material.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { icon: Brain, label: "AI tutor", color: "gradient-primary" },
              { icon: Zap, label: "Instant flashcards", color: "gradient-secondary" },
              { icon: BookOpen, label: "Smart notes", color: "gradient-accent" },
            ].map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="flex items-center gap-2 h-9 pl-1.5 pr-3.5 rounded-full bg-background/70 backdrop-blur border border-border/60"
              >
                <div className={`w-6 h-6 rounded-full ${f.color} flex items-center justify-center inner-highlight`}>
                  <f.icon className="w-3 h-3 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-[12px] font-medium text-foreground">{f.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-between text-[11px] text-muted-foreground"
        >
          <p className="font-mono">© {new Date().getFullYear()} BrainGrid Studio</p>
          <div className="flex items-center gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Help</span>
          </div>
        </motion.div>
      </div>

      {/* RIGHT — Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl gradient-hero flex items-center justify-center inner-highlight">
              <Sparkles className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-display text-xl text-foreground">BrainGrid</span>
          </div>

          <div className="glass-strong rounded-3xl p-8 lg:p-10 relative overflow-hidden">
            {/* Corner decoration */}
            <div className="absolute -top-24 -right-24 w-48 h-48 blob-bg gradient-sun opacity-40 animate-blob" />

            <div className="relative space-y-7">
              <div className="space-y-2">
                <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-[0.2em]">
                  {isLogin ? "Welcome back" : "Create account"}
                </p>
                <h2 className="font-display text-4xl text-foreground leading-tight">
                  {isLogin ? (
                    <>Sign in <span className="italic text-gradient-primary">again</span></>
                  ) : (
                    <>Start <span className="italic text-gradient-primary">learning</span></>
                  )}
                </h2>
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  {isLogin ? "Pick up right where you left off." : "It takes less than a minute."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <AnimatePresence mode="wait" initial={false}>
                  {!isLogin && (
                    <motion.div
                      key="name"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                          <User className="w-3 h-3" /> Display name
                        </label>
                        <input
                          type="text"
                          placeholder="Zain"
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="w-full h-11 px-3.5 rounded-xl bg-background/80 border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/10 text-sm outline-none transition-all"
                          required
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <Mail className="w-3 h-3" /> Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-background/80 border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/10 text-sm outline-none transition-all"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <Lock className="w-3 h-3" /> Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-background/80 border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/10 text-sm outline-none transition-all"
                    minLength={6}
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full h-11 gradient-hero text-white rounded-xl text-sm font-semibold inner-highlight shadow-glow-primary relative overflow-hidden group disabled:opacity-70"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  <span className="relative flex items-center justify-center gap-2">
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        {isLogin ? "Sign in" : "Create account"}
                        <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                      </>
                    )}
                  </span>
                </motion.button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border/60" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-3 text-[10px] text-muted-foreground font-mono uppercase tracking-wider bg-[hsl(var(--card))]">
                    or
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="w-full text-[13px] text-muted-foreground hover:text-foreground transition-colors"
              >
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <span className="text-primary font-semibold">{isLogin ? "Sign up" : "Sign in"}</span>
              </button>
            </div>
          </div>

          <p className="text-center text-[10px] text-muted-foreground font-mono mt-6 tracking-wider">
            Protected by industry-standard encryption
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Auth;
