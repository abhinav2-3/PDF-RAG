"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const AboutFounder: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative group perspective-1000">
            <motion.div
              whileHover={{ rotateY: 5, rotateX: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="bg-slate-200 aspect-[4/5] w-full max-w-md mx-auto">
                <Image
                  width={100}
                  height={50}
                  src="https://picsum.photos/600/800?grayscale"
                  alt="Founder"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8">
                <p className="text-white font-semibold text-lg">Alex Mercer</p>
                <p className="text-slate-300 text-sm">
                  Founder & Lead Engineer
                </p>
              </div>
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute -z-10 top-10 -left-10 w-full h-full border-2 border-slate-100 rounded-2xl hidden md:block" />
          </div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-slate-900">
              Building the future of <br /> knowledge retrieval.
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                "I started PDF Chat because I was tired of Control-F. We live in
                an age of AI, yet we're still manually searching through
                documents like it's 1999."
              </p>
              <p>
                Our mission is simple: To make the world's knowledge instantly
                accessible, comprehensible, and actionable. Whether you're a
                student, researcher, or professional, PDF Chat gives you
                superpowers.
              </p>
            </div>
            <div className="pt-4">
              <Image
                src="https://picsum.photos/100/40?grayscale&blur=2"
                alt="Signature"
                width={100}
                height={10}
                className="h-10 opacity-60"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutFounder;
