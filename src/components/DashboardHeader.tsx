import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, Search, LogOut, Settings as SettingsIcon, Command, Sun, Moon, Sparkles } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const DashboardHeader = () => {
  const { user, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const displayName = user?.user_metadata?.display_name || user?.email?.split("@")[0] || "User";
  const email = user?.email || "";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <header className="h-16 sticky top-0 z-40 px-4 md:px-6 flex items-center justify-between gap-4 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground transition-colors h-9 w-9 rounded-lg hover:bg-muted/60" />

        {/* Command-palette style search */}
        <button className="group hidden md:flex items-center gap-2.5 h-9 px-3 pr-2 rounded-xl bg-muted/50 hover:bg-muted border border-border/60 hover:border-border-strong transition-all duration-200 min-w-[260px]">
          <Search className="w-3.5 h-3.5 text-muted-foreground/70 group-hover:text-muted-foreground transition-colors" />
          <span className="text-[12px] text-muted-foreground/70 flex-1 text-left">
            Search notes, decks, tasks…
          </span>
          <div className="flex items-center gap-1">
            <kbd className="flex items-center gap-0.5 h-5 px-1.5 text-[10px] bg-background border border-border rounded font-mono text-muted-foreground/60">
              <Command className="w-2.5 h-2.5" />K
            </kbd>
          </div>
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        {/* Status pill */}
        <div className="hidden lg:flex items-center gap-1.5 h-8 px-2.5 rounded-full bg-accent/10 border border-accent/20">
          <div className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 animate-ping" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
          </div>
          <span className="text-[10px] text-accent font-semibold font-mono uppercase tracking-wider">Live</span>
        </div>

        {/* Theme toggle */}
        <motion.button
          onClick={toggleTheme}
          whileTap={{ scale: 0.9 }}
          className="h-9 w-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors relative overflow-hidden"
          aria-label="Toggle theme"
        >
          <AnimatePresence mode="wait" initial={false}>
            {theme === "light" ? (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun className="w-4 h-4" strokeWidth={2} />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon className="w-4 h-4" strokeWidth={2} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Notifications */}
        <button className="relative h-9 w-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors">
          <Bell className="w-4 h-4" strokeWidth={2} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary border-2 border-background" />
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-border/60 mx-1 hidden md:block" />

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="h-9 w-9 rounded-xl gradient-hero flex items-center justify-center text-sm font-semibold text-white inner-highlight shadow-soft relative overflow-hidden"
            >
              <span className="relative z-10">{initial}</span>
            </motion.button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 p-1.5 rounded-2xl border-border/60 shadow-float">
            <div className="px-3 py-3 flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl gradient-hero flex items-center justify-center text-sm font-semibold text-white inner-highlight">
                {initial}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-foreground truncate">{displayName}</p>
                <p className="text-[11px] text-muted-foreground font-mono truncate">{email}</p>
              </div>
            </div>
            <DropdownMenuSeparator className="mx-1" />
            <DropdownMenuItem
              onClick={() => navigate("/settings")}
              className="text-[12px] cursor-pointer gap-2.5 rounded-lg py-2 px-3"
            >
              <SettingsIcon className="w-3.5 h-3.5 text-muted-foreground" />
              Settings
              <kbd className="ml-auto text-[9px] font-mono text-muted-foreground bg-muted/60 border border-border rounded px-1.5 py-0.5">⌘,</kbd>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => navigate("/insights")}
              className="text-[12px] cursor-pointer gap-2.5 rounded-lg py-2 px-3"
            >
              <Sparkles className="w-3.5 h-3.5 text-muted-foreground" />
              Your insights
            </DropdownMenuItem>
            <DropdownMenuSeparator className="mx-1" />
            <DropdownMenuItem
              onClick={signOut}
              className="text-[12px] text-destructive cursor-pointer gap-2.5 rounded-lg py-2 px-3 focus:bg-destructive/10 focus:text-destructive"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default DashboardHeader;
