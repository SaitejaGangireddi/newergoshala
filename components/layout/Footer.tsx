"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0A0201] border-t-[6px] border-[#8C6212] overflow-hidden z-50">
      
      {/* Top Gold Filigree Overlay (using multiply blend mode) */}
      <div className="absolute top-0 left-0 right-0 h-10 w-full opacity-40 pointer-events-none">
        <img
          src="https://res.cloudinary.com/dmkjnuolr/image/upload/v1786093366/Header_Gold_Border_Texture_nvjn80.png"
          alt="Gold Texture"
          style={{ mixBlendMode: "multiply" }}
          className="w-full h-full object-cover object-top"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-12 mb-16">
          
          {/* Column 1: Quick Links */}
          <div>
            <h4 className="font-serif text-2xl font-bold text-[#D4AF37] mb-6 flex items-center gap-2">
              <span className="text-xs">❖</span> Quick Links
            </h4>
            <ul className="space-y-4 font-sans text-[15px] text-[#E8D3B4]">
              <li><Link href="/" className="hover:text-[#FFD700] transition-colors flex items-center gap-2"><span className="text-[#8C6212]">›</span> Home</Link></li>
              <li><Link href="/our-cows" className="hover:text-[#FFD700] transition-colors flex items-center gap-2"><span className="text-[#8C6212]">›</span> Our Cows</Link></li>
              <li><Link href="/support-us" className="hover:text-[#FFD700] transition-colors flex items-center gap-2"><span className="text-[#8C6212]">›</span> Support Us</Link></li>
            </ul>
          </div>

          {/* Column 2: Support Options */}
          <div>
            <h4 className="font-serif text-2xl font-bold text-[#D4AF37] mb-6 flex items-center gap-2">
              <span className="text-xs">❖</span> Support Options
            </h4>
            <ul className="space-y-4 font-sans text-[15px] text-[#E8D3B4]">
              <li><Link href="/support-us" className="hover:text-[#FFD700] transition-colors flex items-center gap-2"><span className="text-[#8C6212]">›</span> Gow Pooja (₹1,116)</Link></li>
              <li><Link href="/support-us" className="hover:text-[#FFD700] transition-colors flex items-center gap-2"><span className="text-[#8C6212]">›</span> Adopt a Gow Mata (₹2,800/mo)</Link></li>
              <li><Link href="/support-us" className="hover:text-[#FFD700] transition-colors flex items-center gap-2"><span className="text-[#8C6212]">›</span> Sponsor a Day (₹9,000)</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h4 className="font-serif text-2xl font-bold text-[#D4AF37] mb-6 flex items-center gap-2">
              <span className="text-xs">❖</span> Contact Us
            </h4>
            <ul className="space-y-5 font-sans text-[15px] text-[#E8D3B4]">
              <li className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#D4AF37] shrink-0 mt-0.5 drop-shadow-[0_0_5px_#D4AF37]" />
                <span className="leading-relaxed">Thiruthani Road, Podaturpet – 631208</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-[#D4AF37] shrink-0 drop-shadow-[0_0_5px_#D4AF37]" />
                <span>9047215474 / 8778993820</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-[#D4AF37] shrink-0 drop-shadow-[0_0_5px_#D4AF37]" />
                <a href="mailto:gowsamraksh@gmail.com" className="hover:text-[#FFD700] transition-colors">gowsamraksh@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-10 border-t border-[#D4AF37]/20 text-center flex flex-col md:flex-row items-center justify-center gap-3 font-sans text-xs text-[#D4AF37]/70 uppercase tracking-widest">
          <p>© 2026 Sri Vijaya Lakshmi Gow Samrakshana Trust.</p>
          <span className="hidden md:inline text-[#8C6212]">❖</span>
          <p>All Rights Reserved.</p>
          <span className="hidden md:inline text-[#8C6212]">❖</span>
          <p>Regd. No. : 19/2022</p>
        </div>

      </div>
    </footer>
  );
}
