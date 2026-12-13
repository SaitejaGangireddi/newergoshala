"use client";

import Image from "next/image";
import { ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function AboutUsPage() {
  return (
    <main className="min-h-screen w-full flex flex-col bg-[#1A0703]">
      <Navbar />

      {/* --- SLIM COMPACT HERO --- */}
      <section className="relative w-full bg-[#2B0E05] py-7 px-6 border-b-2 border-[#8C6212] flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37] via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2 mb-1.5 text-[#FFD700] text-[10px]">
            <span>❖</span><span>🪔</span><span>❖</span>
          </div>
          <h1 className="font-serif text-2xl lg:text-3xl font-black text-[#FDFBF7] tracking-tight mb-1">
            About Us
          </h1>
          <p className="font-serif italic text-xs lg:text-sm text-[#E8D3B4]">
            Dedicated to the sacred protection and service of Gow matas
          </p>
        </div>
      </section>

      {/* --- CONTENT SECTION --- */}
      <section className="relative w-full py-16 px-6 lg:px-8 bg-[#1A0703]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-xl lg:text-2xl font-bold text-[#FFD700] mb-3">
              Sri Vijaya Lakshmi Gow Samrakshana Trust
            </h2>
            <div className="h-[2px] w-16 bg-[#D4AF37] mx-auto" />
          </div>

          <div className="space-y-5 font-sans text-xs lg:text-sm text-[#E8D3B4] leading-relaxed">
            <p>
              Sri Vijaya Lakshmi Gow Samrakshana Trust is a sacred sanctuary dedicated entirely to rescuing, rehabilitating, and protecting abandoned desi cows. Situated on SH 106, 17km from Thiruthani towards Podaturpet, our goshala provides a secure haven for cows left vulnerable by their owners, particularly after they stop producing milk or grow old.
            </p>
            <p>
              Currently, we are honored to shelter and nurture around <strong className="text-[#FFD700]">100 Gow matas</strong>, treating them with the utmost reverence, love, and dignity aligned with ancient Vedic traditions. Our expansive 8-acre facility offers open green pastures for grazing, clean water sources, and reliable shelters to protect them through all seasons.
            </p>

            <div className="mt-8 relative bg-gradient-to-b from-[#E6C762] via-[#D4AF37] to-[#B8860B] p-1 rounded-sm shadow-lg">
              <div className="bg-[#1A0703] border border-[#D4AF37]/40 p-6 relative text-center">
                <p className="text-[#FDFBF7] font-medium leading-relaxed text-xs lg:text-sm">
                  This Gowshala is maintained and run by Saints and Veda Pandits who are deeply committed to the protection of these sacred animals. <br/><br/>
                  <span className="font-serif font-black text-[#FFD700] text-base lg:text-lg tracking-wider uppercase">
                    The esteemed Sri Shivananda Swamigal<br/>Guru Parampara
                  </span> 
                  <br/><br/>
                  is in charge of this Gowshala, guiding our daily service with spiritual principles and true devotion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CORE VALUES --- */}
      <section className="relative w-full py-16 px-6 lg:px-8 bg-[#2B0E05] border-y border-[#D4AF37]/20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl lg:text-3xl font-black text-[#FDFBF7]">
              Our Core Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1A0703] border border-[#D4AF37]/30 p-6 rounded-sm text-center shadow-md">
              <ShieldCheck className="h-8 w-8 text-[#FFD700] mx-auto mb-3" />
              <h3 className="font-serif text-base font-bold text-[#FDFBF7] mb-2">Lifelong Protection</h3>
              <p className="font-sans text-xs text-[#E8D3B4] leading-relaxed">
                Ensuring safe haven, nourishment, and medical care for rescued and abandoned cattle through all stages of their lives.
              </p>
            </div>
            
            <div className="bg-[#1A0703] border border-[#D4AF37]/30 p-6 rounded-sm text-center shadow-md">
              <HeartHandshake className="h-8 w-8 text-[#FFD700] mx-auto mb-3" />
              <h3 className="font-serif text-base font-bold text-[#FDFBF7] mb-2">Vedic Tradition</h3>
              <p className="font-sans text-xs text-[#E8D3B4] leading-relaxed">
                Operating strictly under spiritual principles, performing regular Gow poojas, and honoring the sacred role of cows in our ecosystem.
              </p>
            </div>

            <div className="bg-[#1A0703] border border-[#D4AF37]/30 p-6 rounded-sm text-center shadow-md">
              <Sparkles className="h-8 w-8 text-[#FFD700] mx-auto mb-3" />
              <h3 className="font-serif text-base font-bold text-[#FDFBF7] mb-2">Community Outreach</h3>
              <p className="font-sans text-xs text-[#E8D3B4] leading-relaxed">
                Educating visitors, families, and youth on the cultural, spiritual, and ecological significance of cow protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}