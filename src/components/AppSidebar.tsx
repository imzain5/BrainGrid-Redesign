import { LayoutDashboard, FileText, CreditCard, MessageSquare, Calendar, Settings, TrendingUp, BookOpen, ArrowUpFromLine, Sparkles } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { motion } from "framer-motion";

const mainNav = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard, hint: "Home" },
  { title: "AI Tutor", url: "/tutor", icon: MessageSquare, hint: "Chat" },
  { title: "Notes", url: "/notes", icon: FileText, hint: "Library" },
  { title: "Flashcards", url: "/flashcards", icon: CreditCard, hint: "Practice" },
  { title: "Quizzes", url: "/quizzes", icon: BookOpen, hint: "Test" },
];

const toolsNav = [
  { title: "Study Planner", url: "/planner", icon: Calendar },
  { title: "Insights", url: "/insights", icon: TrendingUp },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { open } = useSidebar();
  const navigate = useNavigate();

  return (
    <Sidebar className="border-r border-border/60 bg-sidebar/80 backdrop-blur-xl">
      <SidebarContent className="bg-transparent relative">
        {/* Logo */}
        <div className="px-5 py-5 flex items-center gap-3 relative">
          <motion.div
            className="relative w-10 h-10 rounded-2xl gradient-hero flex items-center justify-center inner-highlight"
            whileHover={{ scale: 1.05, rotate: -4 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            {/* Inner sparkle */}
            <Sparkles className="w-4 h-4 text-white relative z-10" strokeWidth={2.5} />
            {/* Status dot */}
            <motion.div
              className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-accent border-2 border-sidebar"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          {open && (
            <div className="flex flex-col">
              <span className="font-display text-xl leading-none text-foreground tracking-tight">
                BrainGrid
              </span>
              <span className="text-[9px] text-muted-foreground font-mono uppercase tracking-[0.2em] mt-1">
                v2 · studio
              </span>
            </div>
          )}
        </div>

        {/* Primary CTA — Upload */}
        {open ? (
          <div className="px-3 pb-3">
            <motion.button
              onClick={() => navigate("/uploads")}
              className="relative w-full p-3 rounded-2xl overflow-hidden group cursor-pointer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              {/* Gradient bg */}
              <div className="absolute inset-0 gradient-hero" />
              {/* Inner highlight */}
              <div className="absolute inset-0 rounded-2xl" style={{
                boxShadow: 'inset 0 1px 0 0 rgba(255,255,255,0.3), inset 0 0 0 1px rgba(255,255,255,0.15)'
              }} />
              {/* Hover shimmer */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-700" />

              <div className="relative flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                  <ArrowUpFromLine className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-[12px] font-semibold text-white leading-tight">
                    Upload document
                  </p>
                  <p className="text-[10px] text-white/70 mt-0.5">
                    Powers all features
                  </p>
                </div>
                <kbd className="text-[9px] font-mono text-white/80 bg-white/15 border border-white/20 rounded px-1.5 py-0.5">
                  U
                </kbd>
              </div>
            </motion.button>
          </div>
        ) : (
          <div className="px-2 pb-3 flex justify-center">
            <motion.button
              onClick={() => navigate("/uploads")}
              className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center inner-highlight shadow-glow-primary"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUpFromLine className="w-4 h-4 text-white" strokeWidth={2.5} />
            </motion.button>
          </div>
        )}

        {/* Main Nav */}
        <SidebarGroup>
          {open && (
            <SidebarGroupLabel className="text-muted-foreground/60 px-5 py-1 text-[9px] uppercase tracking-[0.22em] font-semibold font-mono">
              Workspace
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {mainNav.map((item, i) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="mx-2 h-auto p-0">
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="nav-link flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 text-muted-foreground hover:text-foreground hover:bg-muted/60 relative group/nav"
                      activeClassName="nav-link-active !bg-primary/10 !text-foreground"
                    >
                      {/* Active indicator bar */}
                      <span className="nav-indicator absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-primary scale-y-0 transition-transform duration-300" />
                      <item.icon className="nav-icon w-[17px] h-[17px] shrink-0 transition-colors" strokeWidth={2} />
                      {open && (
                        <>
                          <span className="text-[13px] font-medium flex-1">{item.title}</span>
                          <kbd className="text-[9px] font-mono text-muted-foreground/50 opacity-0 group-hover/nav:opacity-100 transition-opacity bg-muted/50 rounded px-1.5 py-0.5 border border-border/60">
                            {i + 1}
                          </kbd>
                        </>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Tools */}
        <SidebarGroup className="mt-2">
          {open && (
            <SidebarGroupLabel className="text-muted-foreground/60 px-5 py-1 text-[9px] uppercase tracking-[0.22em] font-semibold font-mono">
              Tools
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {toolsNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="mx-2 h-auto p-0">
                    <NavLink
                      to={item.url}
                      end
                      className="nav-link flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 text-muted-foreground hover:text-foreground hover:bg-muted/60 relative group/nav"
                      activeClassName="nav-link-active !bg-primary/10 !text-foreground"
                    >
                      <span className="nav-indicator absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-primary scale-y-0 transition-transform duration-300" />
                      <item.icon className="nav-icon w-[17px] h-[17px] shrink-0 transition-colors" strokeWidth={2} />
                      {open && <span className="text-[13px] font-medium">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Pro upgrade card — bottom */}
        {open && (
          <div className="mt-auto p-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="relative rounded-2xl p-4 overflow-hidden glass-card"
            >
              {/* Decorative blob */}
              <div className="absolute -top-4 -right-4 w-20 h-20 blob-bg gradient-sun animate-blob" />

              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 rounded-md gradient-sun flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-white" strokeWidth={2.5} />
                  </div>
                  <span className="font-display text-sm text-foreground italic">Upgrade to Pro</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">
                  Unlimited uploads, advanced AI, and priority generation.
                </p>
                <button className="w-full text-[11px] font-semibold text-foreground bg-foreground/5 hover:bg-foreground/10 border border-border rounded-lg py-1.5 transition-colors">
                  Learn more →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
