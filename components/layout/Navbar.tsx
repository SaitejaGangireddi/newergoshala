"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MapPin, Phone } from "lucide-react";

const navItems = [
  {
    title: "HOME",
    href: "/",
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L8 6h8l-4-4zm-5 5l-2 3h14l-2-3H7zm-3 4l-1 3h18l-1-3H4zm-2 4v7h5v-4h6v4h5v-7H2z" />
      </svg>
    ),
  },
  {
    title: "OUR COWS",
    href: "/our-cows",
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 8c-.6 0-1 .4-1 1v1H6V9c0-.6-.4-1-1-1s-1 .4-1 1v4c0 1.1.9 2 2 2h1v4c0 .6.4 1 1 1s1-.4 1-1v-4h8v4c0 .6.4 1 1 1s1-.4 1-1v-4h1c1.1 0 2-.9 2-2V9c0-.6-.4-1-1-1z" />
      </svg>
    ),
  },
  {
    title: "SUPPORT US",
    href: "/support-us",
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
  },
  {
    title: "GALLERY",
    href: "/gallery",
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-1.96-2.36L6.5 17h11l-3.54-4.71z" />
      </svg>
    ),
  },
  {
    title: "ABOUT US",
    href: "/about-us",
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3L2 12h3v8h14v-8h3L12 3zm1 14h-2v-4h2v4z" />
      </svg>
    ),
  },
  {
    title: "CONTACT",
    href: "/support-us#contact",
    icon: (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
      </svg>
    ),
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    setHash(window.location.hash);
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <header className="w-full relative z-50 select-none shadow-2xl">
      
      {/* ================= COMPRESSED TOP HEADER ================= */}
      <div className="relative bg-[#1A0703] border-b-[3px] border-[#8C6212] py-3 px-6 lg:px-8 overflow-hidden">
        
        {/* Subtle Background Glow */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37] via-transparent to-transparent pointer-events-none" />

        {/* Outer Gold Frame Lines */}
        <div className="absolute inset-1 border-[1.5px] border-[#D4AF37]/40 pointer-events-none rounded-sm" />

        <div className="mx-auto max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-4 relative z-10">
          
          {/* LOGO & TRUST NAME */}
          <div className="flex items-center gap-4">
            {/* Scaled Down Logo */}
            <div className="relative h-14 w-14 lg:h-16 lg:w-16 flex-shrink-0">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#684305] via-[#FFD700] to-[#B38318] p-[3px] shadow-[0_0_12px_rgba(212,175,55,0.4)]">
                <div className="relative h-full w-full rounded-full overflow-hidden bg-white">
                  <img
                    src="https://res.cloudinary.com/dmkjnuolr/image/upload/v1786088814/logo_h0oqdr.jpg"
                    alt="Sri Vijaya Lakshmi Gow Samrakshana Trust"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Typography (Slightly tightened) */}
            <div className="text-center lg:text-left">
              <p className="font-serif text-[10px] lg:text-[11px] tracking-[0.25em] font-bold text-[#FFD700] uppercase drop-shadow-sm">
                SRI VIJAYA LAKSHMI
              </p>
              
              <h1 className="font-serif text-xl lg:text-2xl font-black tracking-tight text-[#FDFBF7] leading-none mb-1 drop-shadow-md">
                GOW SAMRAKSHANA TRUST
              </h1>

              {/* REGD NO. */}
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <div className="flex items-center gap-1">
                  <div className="h-[1px] w-6 lg:w-10 bg-gradient-to-r from-transparent via-[#D4AF37] to-[#8C6212]" />
                  <span className="text-[#D4AF37] text-[8px]">❖</span>
                </div>

                <p className="font-serif text-[10px] tracking-[0.2em] text-[#E8D3B4] font-bold uppercase whitespace-nowrap">
                  REGD. NO.: 19/2022
                </p>

                <div className="flex items-center gap-1">
                  <span className="text-[#D4AF37] text-[8px]">❖</span>
                  <div className="h-[1px] w-6 lg:w-10 bg-gradient-to-l from-transparent via-[#D4AF37] to-[#8C6212]" />
                </div>
              </div>
            </div>
          </div>

          {/* CONTACT INFO & DONATE BUTTON */}
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-5 text-xs text-[#FDFBF7]">
            
            {/* Address */}
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2B0E05] text-[#FFD700] shadow-[0_0_8px_rgba(212,175,55,0.2)] border border-[#C49A32]">
                <MapPin className="h-3.5 w-3.5" />
              </div>
              <span className="font-serif font-bold text-[12px] text-[#E8D3B4]">
                Thiruthani Road, Podaturpet – 631208
              </span>
            </div>

            {/* Phone Numbers */}
            <div className="flex items-center gap-2.5 border-l border-[#8C6212]/50 pl-5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2B0E05] text-[#FFD700] shadow-[0_0_8px_rgba(212,175,55,0.2)] border border-[#C49A32]">
                <Phone className="h-3.5 w-3.5" />
              </div>
              <span className="font-serif font-bold text-[12px] tracking-wide text-[#E8D3B4]">
                9047215474 / 8778993820
              </span>
            </div>

            {/* Smaller "DONATE NOW" Button */}
            <Link href="/support-us">
              <button className="relative group overflow-hidden rounded bg-gradient-to-r from-[#C49A32] via-[#E6B653] to-[#B37F1B] px-5 py-2.5 text-[11px] font-serif font-black tracking-widest text-[#1A0703] border border-[#FFD700] shadow-[0_0_10px_rgba(212,175,55,0.4)] transition-all duration-300 hover:scale-105 hover:brightness-110 uppercase cursor-pointer">
                <span>DONATE NOW</span>
              </button>
            </Link>

          </div>

        </div>
      </div>

      {/* ================= COMPRESSED NAVIGATION BAR ================= */}
      <nav className="bg-[#0A0201] border-t-[2px] border-[#FFD700]/60 border-b border-[#000000]">
        <div className="mx-auto max-w-7xl px-2">
          <div className="flex items-center justify-center lg:justify-start overflow-x-auto scrollbar-none">
            {navItems.map((item, idx) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/support-us#contact" && pathname === "/support-us" && hash === "#contact");
              return (
                <Link
                  key={idx}
                  href={item.href}
                  className={`flex items-center gap-2 px-6 py-3 text-[11px] font-serif font-bold tracking-widest transition-all whitespace-nowrap border-r border-[#2B0E05] ${
                    isActive
                      ? "bg-gradient-to-b from-[#D4AF37] via-[#C49A32] to-[#8C6212] text-[#0A0201] shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] border-r-transparent"
                      : "text-[#E8D3B4] hover:bg-[#2B0E05] hover:text-[#FFD700]"
                  }`}
                >
                  <span className={isActive ? "text-[#0A0201]" : "text-[#D4AF37]"}>
                    {item.icon}
                  </span>
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

    </header>
  );
}