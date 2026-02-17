import React, { useState, useEffect, useRef } from "react";
import { Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ChatMessage from "./ChatMessage";
import { Message } from "@/public/types";
import Button from "../ui/Button";
import axios from "axios";
import { formatAIResponse } from "@/utils/formatText";

interface ChatInterfaceProps {
  fileName: string | null;
}

const API = "http://localhost:4000/api/chat/ask";

const ChatInterface: React.FC<ChatInterfaceProps> = ({ fileName }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Initial welcome message
  useEffect(() => {
    if (fileName) {
      setMessages([
        {
          id: "init",
          role: "ai",
          content: `Hi! I've analyzed "${fileName}". You can ask me anything about it.`,
          timestamp: new Date(),
        },
      ]);
    }
  }, [fileName]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI
    try {
      const ASK_API = `${API}?question=${userMsg.content}`;
      console.log("AKK API", ASK_API);
      const response = await axios.get(ASK_API);
      console.log("response", response.data);
      if (response.status === 200) {
        const aiMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: "ai",
          content: formatAIResponse(response.data.data),
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      }
    } catch (error) {
      console.error("Upload error:", error);
      setIsTyping(false);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: "Something went wrong, please try again",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!fileName) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
          <Sparkles className="text-slate-400" size={32} />
        </div>
        <h3 className="text-xl font-semibold text-slate-900">
          No PDF Selected
        </h3>
        <p className="text-slate-500 mt-2 max-w-sm">
          Please upload a document from the left panel to start chatting.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-white relative">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 scrollbar-hide">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-start mb-6"
            >
              <div className="bg-slate-100 rounded-2xl rounded-tl-none p-4 flex items-center gap-2">
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100 sticky bottom-0 w-full z-10">
        <div className="max-w-4xl mx-auto relative flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask questions about your PDF..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-full h-12 px-6 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm text-slate-700 placeholder:text-slate-400"
            disabled={isTyping}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="rounded-full w-12 h-12 px-0! shrink-0"
          >
            <Send
              size={20}
              className={inputValue.trim() && !isTyping ? "ml-1" : ""}
            />
          </Button>
        </div>
        <p className="text-center text-xs text-slate-400 mt-3">
          AI can make mistakes. Please check important information.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
