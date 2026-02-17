"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Button from "../ui/Button";

const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-3xl rounded-full transform translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-purple-600/10 blur-3xl rounded-full transform -translate-x-1/2" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Start Chatting With Your <br /> PDFs Now
          </h2>
          <p className="text-slate-400 text-lg">
            Join thousands of professionals saving hours every week. No credit
            card required for the free tier.
          </p>
          <Link href="/chat">
            <Button
              size="lg"
              variant="secondary"
              className="h-14 px-8 text-lg rounded-full bg-white text-slate-900 hover:bg-slate-100 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-shadow"
            >
              Open PDF Chat
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
