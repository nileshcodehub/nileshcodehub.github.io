import { useState, useCallback } from "react";
import { askPuterAI } from "../utils/aiService";

export const usePuterChat = (maxHistory = 6) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I am Nilesh's AI Assistant. Ask me anything about his experience, projects (like Meds15, Future AGI, MiseIt AI), skills, or background!"
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (content) => {
    if (!content.trim()) return;

    setError(null);
    setIsLoading(true);

    const userMessage = { role: "user", content };

    // Update state to show the user's message immediately
    setMessages((prev) => [...prev, userMessage]);

    try {
      // Get history but slice to match history window constraints (excluding the system message)
      // Since messages contains the initial assistant message + user messages + other assistant messages
      const historyToSend = messages.slice(-maxHistory);
      const apiMessages = [...historyToSend, userMessage];

      const assistantReply = await askPuterAI(apiMessages);

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: assistantReply }
      ]);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [messages, maxHistory]);

  const clearChat = useCallback(() => {
    setMessages([
      {
        role: "assistant",
        content: "Hello! I am Nilesh's AI Assistant. Ask me anything about his experience, projects, skills, or background!"
      }
    ]);
    setError(null);
    setIsLoading(false);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearChat
  };
};
