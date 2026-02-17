import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, CheckCircle, Plus } from "lucide-react";
import Button from "../ui/Button";
import { UploadStatus } from "@/public/types";
import axios from "axios";

const API = "http://localhost:4000/api/pdf/upload";

interface PDFUploaderProps {
  onUploadComplete: (fileName: string) => void;
}

const PDFUploader: React.FC<PDFUploaderProps> = ({ onUploadComplete }) => {
  const [status, setStatus] = useState<UploadStatus>(UploadStatus.IDLE);
  const [fileName, setFileName] = useState<string>("");
  // const [file, setFile] = useState<File | null>(File);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      simulateUpload(file);
      // setFile(file);
    }
  };

  const simulateUpload = async (file: File) => {
    setStatus(UploadStatus.UPLOADING);
    setFileName(file.name);

    try {
      // Create FormData object
      const formData = new FormData();
      formData.append("file", file); // 'file' should match your multer field name

      const response = await axios.post(API, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (progressEvent) => {
          // Optional: track upload progress
          const percentCompleted = progressEvent.total
            ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
            : 0;
          console.log(`Upload Progress: ${percentCompleted}%`);
        },
      });

      console.log("response", response.data);
      setStatus(UploadStatus.SUCCESS);
      onUploadComplete(file.name); // if you have this callback
    } catch (error) {
      console.error("Upload error:", error);
      setStatus(UploadStatus.ERROR);
    }
  };

  const resetUpload = () => {
    setStatus(UploadStatus.IDLE);
    setFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 bg-slate-50 border-r border-slate-200">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf"
        className="hidden"
      />

      <AnimatePresence mode="wait">
        {status === UploadStatus.IDLE && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-sm text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => fileInputRef.current?.click()}
              className="w-48 h-48 rounded-full bg-white shadow-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center gap-4 text-slate-500 hover:border-blue-500 hover:text-blue-600 transition-colors mx-auto mb-6 group"
            >
              <div className="p-4 bg-slate-50 rounded-full group-hover:bg-blue-50 transition-colors">
                <Upload size={32} />
              </div>
              <span className="font-medium">Upload PDF</span>
            </motion.button>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Drop your document here
            </h3>
            <p className="text-slate-500 text-sm">
              Accepts PDF files up to 20MB
            </p>
          </motion.div>
        )}

        {status === UploadStatus.UPLOADING && (
          <motion.div
            key="uploading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mb-6"></div>
            <p className="text-slate-600 font-medium">Processing your PDF...</p>
            <p className="text-slate-400 text-sm mt-2">Reading contents</p>
          </motion.div>
        )}

        {status === UploadStatus.SUCCESS && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm"
          >
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 w-full mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-green-100 text-green-600 rounded-full">
                  <FileText size={24} />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="font-semibold text-slate-900 truncate">
                    {fileName}
                  </p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <CheckCircle size={12} className="mr-1" /> Ready to chat
                  </p>
                </div>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-full" />
              </div>
            </div>

            <Button
              variant="outline"
              onClick={resetUpload}
              className="w-full gap-2 border-dashed"
            >
              <Plus size={16} /> Upload another document
            </Button>
          </motion.div>
        )}
        {status === UploadStatus.ERROR && (
          <motion.div
            key="failed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm"
          >
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 w-full mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-green-100 text-red-600 rounded-full">
                  <FileText size={24} />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="font-semibold text-slate-900 truncate">
                    {fileName}
                  </p>
                  <p className="text-xs text-red-600 flex items-center mt-1">
                    <CheckCircle size={12} className="mr-1" /> Ready to chat
                  </p>
                </div>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 w-full" />
              </div>
            </div>

            <Button
              variant="outline"
              onClick={resetUpload}
              className="w-full gap-2 border-dashed"
            >
              <Plus size={16} /> Re-Upload document
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PDFUploader;
