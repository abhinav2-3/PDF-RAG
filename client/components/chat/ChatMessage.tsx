import React from "react";
import { motion } from "framer-motion";
import { Message } from "@/public/types";
import { User, Bot } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex w-full mb-6 ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`flex max-w-[80%] md:max-w-[70%] gap-3 ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${
            isUser ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"
          }`}
        >
          {isUser ? <User size={16} /> : <Bot size={16} />}
        </div>

        {/* Bubble */}
        <div
          className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
            isUser
              ? "bg-blue-600 text-white rounded-tr-none"
              : "bg-white border border-slate-200 text-slate-800 rounded-tl-none"
          }`}
        >
          {/* Format AI responses with proper styling */}
          {!isUser ? (
            <div className="prose prose-sm max-w-none prose-headings:font-semibold prose-p:my-2 prose-strong:text-slate-900 prose-ul:my-2">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          ) : (
            message.content
          )}

          <div
            className={`text-[10px] mt-2 opacity-70 ${
              isUser ? "text-blue-100" : "text-slate-400"
            }`}
          >
            {message.timestamp.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ChatMessage;
