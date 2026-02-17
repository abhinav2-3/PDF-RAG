import { Zap, Shield, FileText, Search, Share2, Brain } from 'lucide-react';
import { FeatureItem, Testimonial } from './types';

export const FEATURES: FeatureItem[] = [
  {
    id: 1,
    title: "Instant Analysis",
    description: "Get summaries and insights in milliseconds using advanced AI models.",
    icon: Zap,
    className: "md:col-span-2",
  },
  {
    id: 2,
    title: "Secure & Private",
    description: "Your data is encrypted and never shared with third parties.",
    icon: Shield,
    className: "md:col-span-1",
  },
  {
    id: 3,
    title: "Smart Citations",
    description: "Every answer links directly back to the source text.",
    icon: FileText,
    className: "md:col-span-1",
  },
  {
    id: 4,
    title: "Deep Search",
    description: "Find exactly what you're looking for across hundreds of pages.",
    icon: Search,
    className: "md:col-span-2",
  },
  {
    id: 5,
    title: "Share Insights",
    description: "Collaborate with your team by sharing chat contexts.",
    icon: Share2,
    className: "md:col-span-1",
  },
  {
    id: 6,
    title: "Multi-Language",
    description: "Chat with documents in over 50 languages seamlessly.",
    icon: Brain,
    className: "md:col-span-2",
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Legal Researcher",
    avatar: "https://picsum.photos/100/100?random=1",
    text: "This tool has cut my research time in half. Being able to ask questions to 100-page contracts is a game changer.",
    rating: 5
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "PhD Student",
    avatar: "https://picsum.photos/100/100?random=2",
    text: "I use this for all my literature reviews. The citation feature ensures I never hallucinate facts.",
    rating: 5
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Product Manager",
    avatar: "https://picsum.photos/100/100?random=3",
    text: "Uploaded our technical specs and got instant answers for the marketing team. Incredible efficiency boost.",
    rating: 4
  },
  {
    id: 4,
    name: "David Kim",
    role: "Financial Analyst",
    avatar: "https://picsum.photos/100/100?random=4",
    text: "Analyzing annual reports used to take days. Now I just upload the PDF and ask for the key metrics.",
    rating: 5
  },
  {
    id: 5,
    name: "Jessica Alverez",
    role: "Medical Student",
    avatar: "https://picsum.photos/100/100?random=5",
    text: "Studying complex medical journals is so much easier when I can ask for simplified summaries.",
    rating: 5
  }
];