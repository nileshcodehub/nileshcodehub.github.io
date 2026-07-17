import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, RefreshCw, Bot, Sparkles } from "lucide-react";
import { usePuterChat } from "../../hooks/usePuterChat";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { puter } from "@heyputer/puter.js";
import ReactMarkdown from "react-markdown";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, isLoading, error, sendMessage, clearChat } = usePuterChat();
  const messagesEndRef = useRef(null);

  const presetQuestions = [
    "What is Meds15?",
    "Tell me about Future AGI",
    "What are Nilesh's top skills?",
    "Show me Nilesh's certificates"
  ];

  const handleToggle = async () => {
    if (!isOpen) {
      // Trigger silent temporary user creation upon open request
      try {
        if (!puter.auth.isSignedIn()) {
          await puter.auth.signIn({ attempt_temp_user_creation: true });
        }
      } catch (err) {
        console.error("Temporary authentication failed:", err);
      }
    }
    setIsOpen(!isOpen);
  };

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;
    const text = input;
    setInput("");
    
    // Fallback authentication check
    try {
      if (!puter.auth.isSignedIn()) {
        await puter.auth.signIn({ attempt_temp_user_creation: true });
      }
    } catch (err) {
      console.error("Authentication failed during send:", err);
    }
    
    await sendMessage(text);
  };

  const handlePresetClick = async (question) => {
    if (isLoading) return;
    
    // Fallback authentication check
    try {
      if (!puter.auth.isSignedIn()) {
        await puter.auth.signIn({ attempt_temp_user_creation: true });
      }
    } catch (err) {
      console.error("Authentication failed during preset click:", err);
    }
    
    await sendMessage(question);
  };

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Action Button */}
      <Motion.button
        onClick={handleToggle}
        className="w-14 h-14 rounded-full bg-accent hover:bg-accent-hover text-bg flex items-center justify-center shadow-lg cursor-pointer transition-colors duration-300 relative group border-0 outline-none"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <Motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={24} />
            </Motion.div>
          ) : (
            <Motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <MessageSquare size={24} />
            </Motion.div>
          )}
        </AnimatePresence>
        
        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-full bg-accent/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
      </Motion.button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute bottom-20 right-0 w-[92vw] sm:w-[400px] h-[550px] rounded-2xl bg-card-bg/95 border border-border-custom shadow-2xl flex flex-col overflow-hidden backdrop-blur-md"
          >
            {/* Header */}
            <div className="p-4 border-b border-border-custom flex items-center justify-between bg-bg/50">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary text-sm flex items-center gap-1.5">
                    Nilesh's Agent
                    <Sparkles size={12} className="text-accent animate-pulse" />
                  </h3>
                  <p className="text-[11px] text-text-secondary">Ask me about Nilesh's experience</p>
                </div>
              </div>
              <button
                onClick={clearChat}
                title="Clear chat log"
                className="p-2 text-text-secondary hover:text-accent rounded-lg hover:bg-bg/40 cursor-pointer transition-colors duration-200 border-0 bg-transparent outline-none"
              >
                <RefreshCw size={15} />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[82%] p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "bg-accent text-bg font-medium rounded-tr-none"
                        : "bg-bg/60 text-text-primary border border-border-custom rounded-tl-none"
                    }`}
                  >
                    {msg.role === "user" ? (
                      msg.content
                    ) : (
                      <ReactMarkdown
                        components={{
                          p: ({ ...props }) => <p className="mb-1.5 last:mb-0" {...props} />,
                          ul: ({ ...props }) => <ul className="list-disc pl-4 mb-2 space-y-1" {...props} />,
                          ol: ({ ...props }) => <ol className="list-decimal pl-4 mb-2 space-y-1" {...props} />,
                          li: ({ ...props }) => <li className="mb-0.5" {...props} />,
                          strong: ({ ...props }) => <strong className="font-bold text-accent" {...props} />,
                          code: ({ ...props }) => <code className="bg-bg/85 px-1.5 py-0.5 rounded text-[10px] font-mono text-accent" {...props} />,
                          a: ({ ...props }) => <a className="text-accent underline hover:text-accent-hover font-semibold" target="_blank" rel="noopener noreferrer" {...props} />
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-bg/60 text-text-secondary border border-border-custom p-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              {error && (
                <div className="p-2 bg-red-500/10 text-red-500 rounded-lg text-[11px] text-center border border-red-500/20">
                  {error}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions (visible when history is clean or at the bottom) */}
            {messages.length === 1 && !isLoading && (
              <div className="px-4 pb-2 pt-1 flex flex-col gap-1.5 bg-bg/25">
                <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-wider pl-1">Suggested Questions</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {presetQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePresetClick(q)}
                      className="text-left p-2 rounded-lg bg-bg/40 border border-border-custom hover:border-accent/40 text-[11px] text-text-secondary hover:text-text-primary transition-all duration-200 cursor-pointer truncate outline-none"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Input Form */}
            <form
              onSubmit={handleSend}
              className="p-3 border-t border-border-custom flex items-center gap-2 bg-bg/50"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 bg-bg/80 border border-border-custom focus:border-accent text-text-primary text-xs rounded-xl px-3.5 py-2.5 outline-none transition-all duration-200"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2.5 rounded-xl bg-accent text-bg disabled:opacity-40 disabled:hover:bg-accent hover:bg-accent-hover transition-colors duration-200 flex items-center justify-center cursor-pointer shadow-md disabled:cursor-not-allowed border-0 outline-none"
              >
                <Send size={15} />
              </button>
            </form>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
