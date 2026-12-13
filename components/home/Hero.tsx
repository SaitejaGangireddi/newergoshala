"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full bg-[#1A0703] overflow-hidden">
      
      {/* Dynamic Viewport Height matching the slim header */}
      <div className="relative w-full h-[calc(100vh-110px)] min-h-[500px] overflow-hidden">
        
        {/* Background Image with Slow Zoom-in Effect on Load */}
        <motion.div
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="https://res.cloudinary.com/dmkjnuolr/image/upload/v1786106940/sparkpixai-make-ai-photo-realistic-1786106808186_bljbhy.webp"
            alt="Sri Vijaya Lakshmi Gow Samrakshana Trust"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_80%]"
          />
        </motion.div>

        {/* Rich Radial & Linear Gradient Overlays for Depth and Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0703]/90 via-[#1A0703]/50 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,_var(--tw-gradient-stops))] from-black/40 via-transparent to-transparent pointer-events-none" />

        {/* Content Overlay */}
        <div className="absolute inset-0 z-10 mx-auto h-full w-full max-w-7xl px-8 lg:px-16 flex items-center">
          <div className="max-w-xl lg:max-w-2xl mt-4 lg:mt-0">
            
            {/* Staggered Grand Title with Golden Metallic Gradient */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-serif text-5xl sm:text-6xl lg:text-[5rem] font-black tracking-tight leading-[1.05] drop-shadow-[0_4px_15px_rgba(0,0,0,0.8)]"
            >
              <span className="text-[#FDFBF7]">Protecting</span> <br />
              <span className="italic font-serif bg-gradient-to-r from-[#FFD700] via-[#F3E5AB] to-[#C5A059] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)]">
                Sacred Cows
              </span>
            </motion.h1>

            {/* Traditional Gold Ornament Divider */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="my-5 flex items-center gap-3"
            >
              <div className="h-[1.5px] w-14 bg-gradient-to-r from-[#D4AF37] to-transparent" />
              <span className="text-[#D4AF37] text-sm drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]">❖ 🪔 ❖</span>
              <div className="h-[1.5px] w-14 bg-gradient-to-l from-[#D4AF37] to-transparent" />
            </motion.div>

            {/* Tagline with Smooth Fade-in */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="font-serif italic text-lg sm:text-xl lg:text-2xl text-[#E8E1D3] drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] max-w-lg"
            >
              &ldquo;Rig Ved: Cow is the Mother of the Universe&rdquo;
            </motion.p>

            {/* Grand Call-to-Action Button with Pulse Glow */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
              className="mt-8"
            >
              <Link href="/support-us">
                <button className="relative group overflow-hidden flex items-center gap-3 rounded-sm bg-gradient-to-r from-[#4A0B04] via-[#630E05] to-[#310602] px-8 py-3.5 text-xs sm:text-sm font-serif font-black tracking-[0.2em] text-[#FDFBF7] border-2 border-[#D4AF37] shadow-[0_6px_20px_rgba(0,0,0,0.7)] transition-all duration-300 hover:scale-105 hover:border-[#FFD700] hover:shadow-[0_0_25px_rgba(212,175,55,0.5)] uppercase cursor-pointer">
                  {/* Shimmer Effect overlay */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 pointer-events-none" />
                  
                  <span className="text-[#FFD700] text-base drop-shadow-[0_0_5px_#FFD700]">🪔</span>
                  <span className="relative z-10">HELP US SAVE LIVES</span>
                </button>
              </Link>
            </motion.div>

          </div>
        </div>
      </div>

    </section>
  );
}