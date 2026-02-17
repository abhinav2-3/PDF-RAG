"use client";

import React, { useEffect, useState } from "react";
import PDFUploader from "../../components/chat/PDFUploader";
import ChatInterface from "../../components/chat/ChatInterface";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import axios from "axios";

const ChatPage: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  // Delete ChromaDB data on page load
  useEffect(() => {
    const deleteChromaData = async () => {
      try {
        console.log("🗑️ Deleting ChromaDB data on page load...");
        const response = await axios.delete(
          "http://localhost:4000/api/chat/delete"
        );
        console.log("Response", response.data);
      } catch (error) {
        console.error("❌ Failed to delete ChromaDB data:", error);
      }
    };
    deleteChromaData();
  }, []);
  return (
    <div className="h-screen w-full bg-slate-50 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-20 shadow-sm">
        <Link
          href="/"
          className="flex items-center text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ChevronLeft size={20} className="mr-1" />
          <span className="font-medium">Back to Home</span>
        </Link>
        <div className="font-bold text-slate-900">PDF Chat UI</div>
        <div className="w-20" /> {/* Spacer for centering */}
      </header>

      {/* Main Split Layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Panel - Upload */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-[400px] lg:w-[450px] bg-slate-50 flex-shrink-0 z-10"
        >
          <PDFUploader onUploadComplete={(name) => setUploadedFile(name)} />
        </motion.div>

        {/* Right Panel - Chat */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 bg-white relative z-0"
        >
          <ChatInterface fileName={uploadedFile} />
        </motion.div>
      </div>
    </div>
  );
};

export default ChatPage;
