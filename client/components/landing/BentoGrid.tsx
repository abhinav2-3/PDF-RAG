"use client";

import React from "react";
import { motion } from "framer-motion";
import { FEATURES } from "@/public/constants";

const BentoGrid: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-slate-900">
            Everything you need to <br /> master your documents
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Powerful features wrapped in a simple, intuitive interface.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)] max-w-6xl mx-auto">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, shadow: "0px 10px 20px rgba(0,0,0,0.05)" }}
                className={`group relative overflow-hidden rounded-2xl bg-slate-50 p-6 border border-slate-100 transition-all shadow-sm ${feature.className}`}
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Icon size={80} />
                </div>

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-sm mb-4">
                    <Icon className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-slate-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
