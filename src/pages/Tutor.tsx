import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Bot, Copy, Loader2, RotateCcw, FileText, ArrowRight, User } from "lucide-react";
import { toast } from "sonner";
import { streamChat, type ChatMessage } from "@/lib/streamChat";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import ReactMarkdown from "react-markdown";
import { motion, AnimatePresence } from "framer-motion";

const Tutor = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedTopics, setSuggestedTopics] = useState<string[]>([]);
  const [hasUploads, setHasUploads] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  useEffect(() => {
    if (!user) return;
    const fetchContext = async () => {
      const { data: notes } = await supabase
        .from("notes")
        .select("title, subject, summary")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(6);

      if (notes && notes.length > 0) {
        setHasUploads(true);
        const topics: string[] = [];
        notes.forEach((n: any) => {
          if (n.title) topics.push(`Explain "${n.title}"`);
          if (n.subject && topics.length < 6) topics.push(`Quiz me on ${n.subject}`);
        });
        setSuggestedTopics(topics.slice(0, 4));
      } else {
        setSuggestedTopics([
          "Explain mitosis vs meiosis",
          "What is Newton's 2nd law?",
          "How do chemical bonds form?",
          "Solve a calculus integral",
        ]);
      }
    };
    fetchContext();
  }, [user]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;
    const userMsg: ChatMessage = { role: "user", content: text.trim() };
    const allMessages = [...messages, userMsg];
    setMessages(allMessages);
    setInput("");
    setIsLoading(true);

    let assistantContent = "";
    const upsert = (chunk: string) => {
      assistantContent += chunk;
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) => i === prev.length - 1 ? { ...m, content: assistantContent } : m);
        }
        return [...prev, { role: "assistant", content: assistantContent }];
      });
    };

    try {
      await streamChat({
        messages: allMessages,
        includeContext: true,
        onDelta: upsert,
        onDone: () => setIsLoading(false),
        onError: (err) => { toast.error(err); setIsLoading(false); },
      });
    } catch {
      toast.error("Failed to connect to AI tutor");
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); sendMessage(input); };
  const copyText = (text: string) => { navigator.clipboard.writeText(text); toast.success("Copied"); };

  return (
    <div className="h-[calc(100vh-4rem)] p-4 md:p-6 flex flex-col">
      <div className="glass-card rounded-3xl flex-1 flex flex-col overflow-hidden relative">
        {/* Decorative blob */}
        <div className="absolute -top-24 -left-24 w-64 h-64 blob-bg gradient-secondary animate-blob opacity-30" />

        {/* Header */}
        <div className="relative flex items-center gap-3 px-6 py-4 border-b border-border/60">
          <motion.div
            className="w-10 h-10 rounded-2xl gradient-hero flex items-center justify-center inner-highlight"
            animate={{ rotate: [0, 3, -3, 0] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
          >
            <Sparkles className="w-4 h-4 text-white" strokeWidth={2.5} />
          </motion.div>
          <div className="flex-1">
            <h1 className="text-[15px] font-semibold text-foreground leading-tight">
              AI <span className="font-display italic text-muted-foreground">tutor</span>
            </h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-soft" />
              <p className="text-[10px] text-muted-foreground font-mono">
                {hasUploads ? "context · your library" : "ready"}
              </p>
            </div>
          </div>
          <button
            onClick={() => setMessages([])}
            className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-muted/60 hover:bg-muted border border-border/60 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            New
          </button>
        </div>

        {/* Messages */}
        <div className="relative flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-3xl mx-auto space-y-5">
            {messages.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center py-8 space-y-3"
              >
                <div className="w-14 h-14 rounded-3xl gradient-hero flex items-center justify-center mx-auto inner-highlight shadow-glow-primary">
                  <Sparkles className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <h2 className="font-display text-3xl text-foreground">
                  Ask me <span className="italic text-gradient-hero">anything</span>
                </h2>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  {hasUploads
                    ? "I've read your uploads. Ask about concepts, get quizzed, or connect ideas across your notes."
                    : "Upload a document for personalized tutoring — or ask any study question now."}
                </p>
              </motion.div>
            )}

            {messages.length === 0 && hasUploads && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 mx-auto w-fit px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20"
              >
                <FileText className="w-3 h-3 text-accent" strokeWidth={2.25} />
                <span className="text-[10px] text-accent font-mono font-semibold uppercase tracking-wider">
                  Your materials loaded
                </span>
              </motion.div>
            )}

            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  {message.role === "assistant" ? (
                    <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shrink-0 mt-0.5 inner-highlight">
                      <Bot className="w-4 h-4 text-white" strokeWidth={2.25} />
                    </div>
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-muted border border-border flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-4 h-4 text-muted-foreground" strokeWidth={2.25} />
                    </div>
                  )}
                  <div className="space-y-1.5 max-w-[85%]">
                    <div className={`px-4 py-3 rounded-2xl text-[14px] leading-relaxed ${
                      message.role === "assistant"
                        ? "bg-muted/60 text-foreground/90 rounded-tl-sm"
                        : "gradient-hero text-white rounded-tr-sm inner-highlight"
                    }`}>
                      {message.role === "assistant" ? (
                        <div className="prose prose-sm max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 dark:prose-invert">
                          <ReactMarkdown>{message.content}</ReactMarkdown>
                        </div>
                      ) : (
                        <p className="whitespace-pre-line">{message.content}</p>
                      )}
                    </div>
                    {message.role === "assistant" && (
                      <div className="flex items-center gap-1 pl-1">
                        <button
                          onClick={() => copyText(message.content)}
                          className="h-6 w-6 rounded-md hover:bg-muted/60 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shrink-0 mt-0.5 inner-highlight">
                  <Bot className="w-4 h-4 text-white" strokeWidth={2.25} />
                </div>
                <div className="px-4 py-3.5 rounded-2xl bg-muted/60 rounded-tl-sm">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Suggestions */}
        {messages.length === 0 && suggestedTopics.length > 0 && (
          <div className="relative px-6 py-3 border-t border-border/60">
            <div className="max-w-3xl mx-auto flex flex-wrap gap-2 justify-center">
              {suggestedTopics.map((topic, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  onClick={() => sendMessage(topic)}
                  className="text-[12px] px-3 py-1.5 rounded-full bg-muted/50 hover:bg-muted border border-border/60 hover:border-primary/40 text-muted-foreground hover:text-foreground transition-all"
                >
                  {topic}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <form onSubmit={handleSubmit} className="relative px-6 py-4 border-t border-border/60">
          <div className="max-w-3xl mx-auto flex gap-2">
            <div className="flex-1 relative">
              <input
                placeholder={hasUploads ? "Ask about your materials…" : "Ask me anything…"}
                className="w-full h-11 px-4 pr-12 rounded-xl bg-muted/50 border border-border/60 focus:border-primary/40 focus:bg-background text-[14px] outline-none transition-all placeholder:text-muted-foreground/60"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
              />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-muted-foreground/60 bg-background border border-border rounded px-1.5 py-0.5">
                ↵
              </kbd>
            </div>
            <button
              type="submit"
              className="h-11 px-5 gradient-hero text-white rounded-xl text-[13px] font-semibold inner-highlight flex items-center gap-2 hover:shadow-glow-primary transition-shadow disabled:opacity-50"
              disabled={isLoading || !input.trim()}
            >
              <Send className="w-3.5 h-3.5" strokeWidth={2.5} />
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Tutor;
