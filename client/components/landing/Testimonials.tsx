"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/public/constants";
import Image from "next/image";

const Testimonials: React.FC = () => {
  const constraintsRef = useRef(null);

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-12">
        <h2 className="text-3xl font-bold text-center text-slate-900">
          Loved by thousands of users
        </h2>
        <p className="text-center text-slate-600 mt-2">
          Drag to explore what people are saying
        </p>
      </div>

      <div
        ref={constraintsRef}
        className="w-full cursor-grab active:cursor-grabbing"
      >
        <motion.div
          className="flex gap-6 px-4 md:px-24 w-max"
          drag="x"
          dragConstraints={constraintsRef}
          // Approximate width calculation for drag limits could be improved with dynamic measurement,
          // but setting a wide left constraint works for this mock.
          dragElastic={0.1}
        >
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.id}
              className="w-[350px] md:w-[400px] bg-white p-8 rounded-2xl shadow-sm border border-slate-100 shrink-0 select-none pointer-events-none"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < t.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-slate-300"
                    }
                  />
                ))}
              </div>
              <p className="text-slate-700 mb-6 italic leading-relaxed">
                {t.text}
              </p>
              <div className="flex items-center gap-4">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={10}
                  height={10}
                  className="w-10 h-10 rounded-full object-cover bg-slate-200"
                />
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">
                    {t.name}
                  </h4>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
