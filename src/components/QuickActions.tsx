import { Upload, Brain, FileText, Calendar, Zap, BookOpen, Sparkles, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const actions = [
  { icon: Upload, label: "Upload", desc: "PDF, DOCX", gradient: "gradient-primary", path: "/uploads" },
  { icon: Brain, label: "AI Tutor", desc: "Ask anything", gradient: "gradient-secondary", path: "/tutor" },
  { icon: FileText, label: "Flashcards", desc: "Auto cards", gradient: "gradient-accent", path: "/flashcards" },
  { icon: Zap, label: "Quiz", desc: "Test yourself", gradient: "gradient-sun", path: "/quizzes" },
  { icon: Calendar, label: "Planner", desc: "Schedule", gradient: "gradient-warm", path: "/planner" },
  { icon: BookOpen, label: "Library", desc: "All notes", gradient: "gradient-primary", path: "/notes" },
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="relative"
    >
      <div className="flex items-baseline justify-between mb-3 px-1">
        <div className="flex items-baseline gap-2">
          <h3 className="font-display text-xl text-foreground leading-none">
            Quick <span className="italic">actions</span>
          </h3>
          <span className="text-[10px] text-muted-foreground/60 font-mono uppercase tracking-wider">
            · jump in
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-2.5">
        {actions.map((action, index) => (
          <motion.button
            key={action.label}
            onClick={() => navigate(action.path)}
            className="group relative p-4 rounded-2xl glass-card hover:shadow-float transition-all duration-300 overflow-hidden text-left"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Colored glow on hover */}
            <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-2xl ${action.gradient}`} />

            {/* Arrow on hover */}
            <div className="absolute top-3 right-3 w-5 h-5 rounded-md bg-muted/80 border border-border/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0">
              <ArrowUpRight className="w-3 h-3 text-foreground" strokeWidth={2.5} />
            </div>

            <div className="flex flex-col gap-3 relative">
              <div className={`w-9 h-9 rounded-xl ${action.gradient} flex items-center justify-center inner-highlight group-hover:-rotate-6 transition-transform duration-300`}>
                <action.icon className="w-4 h-4 text-white" strokeWidth={2.25} />
              </div>
              <div>
                <p className="text-[12px] font-semibold text-foreground leading-tight">{action.label}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{action.desc}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default QuickActions;
