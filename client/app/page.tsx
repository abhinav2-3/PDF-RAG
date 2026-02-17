import React from "react";
import Hero from "../components/landing/Hero";
import BentoGrid from "../components/landing/BentoGrid";
import Testimonials from "../components/landing/Testimonials";
import AboutFounder from "../components/landing/AboutFounder";
import CTA from "../components/landing/CTA";

const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <BentoGrid />
      <Testimonials />
      <AboutFounder />
      <CTA />

      <footer className="bg-slate-900 py-8 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          © 2024 PDF Chat UI. Built by Abhinav.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
