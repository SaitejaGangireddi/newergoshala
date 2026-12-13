"use client";

import Link from "next/link";
import { Heart, Leaf, Sparkles } from "lucide-react";

const helpOptions = [
  {
    title: "Sponsor Gow Pooja",
    icon: <Sparkles className="h-7 w-7" strokeWidth={1.5} />,
    description: "₹1,116 for special cow worship ceremonies at our goshala.",
  },
  {
    title: "Adopt a Gow Mata",
    icon: <Leaf className="h-7 w-7" strokeWidth={1.5} />,
    description: "₹2,800 per month to support one cow's food, shelter, and medical care.",
  },
  {
    title: "Sponsor One Day",
    icon: <Heart className="h-7 w-7" strokeWidth={1.5} />,
    description: "₹9,000 to cover one full day's expenditure for all our Gow Matas.",
  }
];

export default function Donate() {
  return (
    <section className="relative w-full flex flex-col shadow-2xl z-20">
      
      {/* --- CURRENT CHALLENGE (Dark Mahagony Section) --- */}
      <div className="relative bg-[#2B0E05] py-24 px-6 lg:px-8 border-t-4 border-[#D4AF37]/50">
        <div className="absolute inset-0 opacity-10 bg-[url('https://res.cloudinary.com/dmkjnuolr/image/upload/v1786093366/Header_Gold_Border_Texture_nvjn80.png')] mix-blend-multiply pointer-events-none object-cover" />
        
        <div className="mx-auto max-w-4xl text-center relative z-10 bg-[#1A0703]/80 p-10 lg:p-16 border border-[#D4AF37]/30 rounded-sm backdrop-blur-sm">
          <h2 className="font-serif text-3xl lg:text-5xl font-black text-[#FFD700] tracking-tight mb-6 drop-shadow-md">
            Our Current Challenge
          </h2>
          
          <div className="space-y-6 font-sans text-base lg:text-lg text-[#E8D3B4] leading-relaxed">
            <p>
              After being hit suddenly and harshly by the COVID crisis, we are struggling to sustain our operations. We currently face a deficit of <strong className="text-[#FDFBF7] font-black border-b border-[#FFD700]">1 lakh 20 thousand rupees</strong> to maintain proper care for our rescued cows.
            </p>
            <p>
              Daily expenses include feed, medical care, shelter maintenance, and staff salaries. Your support, no matter how small, can help us continue our mission of protecting these sacred animals.
            </p>
          </div>
        </div>
      </div>

      {/* --- HOW YOU CAN HELP --- */}
      <div className="relative bg-[#1A0703] py-24 px-6 lg:px-8 border-y border-[#D4AF37]/20">
        <div className="mx-auto max-w-6xl">
          
          <div className="flex flex-col items-center justify-center mb-16 text-center">
            <h2 className="font-serif text-3xl lg:text-5xl font-black text-[#FDFBF7] tracking-tight drop-shadow-lg">
              How You Can Help
            </h2>
            <div className="mt-6 flex items-center gap-4 opacity-90">
              <div className="h-[2px] w-24 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <div className="h-3 w-3 rotate-45 bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
              <div className="h-[2px] w-24 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>
          </div>

          {/* Help Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {helpOptions.map((option, idx) => (
              <div key={idx} className="relative bg-[#2B0E05] border border-[#D4AF37]/30 p-10 rounded-sm text-center shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-2 border border-[#D4AF37]/10 pointer-events-none" />
                
                <div className="mx-auto w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-b from-[#D4AF37] to-[#8C6212] text-[#1A0703] mb-8 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                  {option.icon}
                </div>
                
                <h3 className="font-serif text-2xl font-bold text-[#FDFBF7] mb-4">{option.title}</h3>
                <p className="font-sans text-[15px] text-[#E8D3B4] leading-relaxed">
                  {option.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <Link
              href="/support-us"
              className="px-10 py-4 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#1A0703] text-sm font-black uppercase tracking-[0.2em] rounded-sm hover:brightness-110 transition-all shadow-[0_0_25px_rgba(212,175,55,0.3)]"
            >
              Learn More About Supporting Us
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}
