import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Bot, Loader2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { streamChat, type ChatMessage } from "@/lib/streamChat";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import ReactMarkdown from "react-markdown";
import { motion, AnimatePresence } from "framer-motion";

const suggestions = [
  "Explain Newton's laws simply",
  "Quiz me on my latest notes",
  "Summarize my last upload",
];

const AIChat = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasUploads, setHasUploads] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!user) return;
    supabase.from("notes").select("id").eq("user_id", user.id).limit(1)
      .then(({ data }) => { if (data && data.length > 0) setHasUploads(true); });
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

  return (
    <div className="glass-card rounded-2xl flex flex-col h-[460px] overflow-hidden relative">
      {/* Decorative blob */}
      <div className="absolute -top-16 -left-16 w-40 h-40 blob-bg gradient-secondary animate-blob opacity-40" />

      {/* Header */}
      <div className="relative flex items-center gap-3 px-4 py-3 border-b border-border/60">
        <motion.div
          className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center inner-highlight"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Sparkles className="w-3.5 h-3.5 text-white" strokeWidth={2.25} />
        </motion.div>
        <div className="flex-1">
          <h3 className="text-[13px] font-semibold text-foreground leading-tight">
            AI <span className="font-display italic text-muted-foreground">tutor</span>
          </h3>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-soft" />
            <p className="text-[10px] text-muted-foreground font-mono">
              {hasUploads ? "context loaded" : "ready"}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="relative flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2.5"
          >
            <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center shrink-0 mt-0.5 inner-highlight">
              <Bot className="w-3.5 h-3.5 text-white" strokeWidth={2.25} />
            </div>
            <div className="max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-tl-sm text-[13px] leading-relaxed bg-muted/60 text-foreground/90">
              {hasUploads
                ? "Hey! I've got your study materials loaded. Ask me anything about them."
                : "Hi there. I'm ready to help with any concept, equation, or topic you're studying."}
            </div>
          </motion.div>
        )}

        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-2.5 ${message.role === "user" ? "flex-row-reverse" : ""}`}
            >
              {message.role === "assistant" ? (
                <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center shrink-0 mt-0.5 inner-highlight">
                  <Bot className="w-3.5 h-3.5 text-white" strokeWidth={2.25} />
                </div>
              ) : null}
              <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                message.role === "assistant"
                  ? "bg-muted/60 text-foreground/90 rounded-tl-sm"
                  : "gradient-primary text-white rounded-tr-sm inner-highlight"
              }`}>
                {message.role === "assistant" ? (
                  <div className="prose prose-sm max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 dark:prose-invert">
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  </div>
                ) : message.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <div className="flex gap-2.5">
            <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center shrink-0 mt-0.5 inner-highlight">
              <Bot className="w-3.5 h-3.5 text-white" strokeWidth={2.25} />
            </div>
            <div className="px-3.5 py-3 rounded-2xl bg-muted/60 rounded-tl-sm">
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

      {/* Suggestions */}
      {messages.length === 0 && (
        <div className="relative px-4 py-2 border-t border-border/60">
          <div className="flex gap-1.5 overflow-x-auto">
            {suggestions.map((s, i) => (
              <motion.button
                key={i}
                onClick={() => sendMessage(s)}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.06 }}
                className="shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-muted/50 hover:bg-muted border border-border/60 text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
              >
                {s}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSubmit} className="relative px-4 py-3 border-t border-border/60">
        <div className="flex gap-2 items-center">
          <input
            placeholder={hasUploads ? "Ask about your materials…" : "Ask about any concept…"}
            className="flex-1 h-9 px-3 rounded-xl bg-muted/50 border border-border/60 focus:border-primary/40 focus:bg-background text-[13px] outline-none transition-all placeholder:text-muted-foreground/60"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            className="h-9 w-9 rounded-xl gradient-primary inner-highlight flex items-center justify-center text-white hover:shadow-glow-primary transition-shadow disabled:opacity-50"
            disabled={isLoading || !input.trim()}
          >
            {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AIChat;
