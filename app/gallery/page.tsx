"use client";

import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { GALLERY_PHOTOS } from "@/data/goshala";

export default function GalleryPage() {
  return (
    <main className="min-h-screen w-full flex flex-col bg-[#1A0703]">
      <Navbar />

      <section className="relative w-full bg-[#2B0E05] py-10 px-6 border-b-2 border-[#8C6212] text-center">
        <h1 className="font-serif text-3xl lg:text-4xl font-black text-[#FDFBF7] mb-2">
          Goshala Gallery
        </h1>
        <p className="font-serif italic text-sm text-[#E8D3B4]">
          Moments of devotion, daily care, and shelter at Sri Vijaya Lakshmi Gow Samrakshana Trust
        </p>
      </section>

      <section className="relative w-full py-16 px-6 lg:px-8 bg-[#1A0703]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <div
              key={idx}
              className="group bg-[#2B0E05] border border-[#D4AF37]/30 rounded-sm overflow-hidden shadow-xl"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 border-t border-[#D4AF37]/20">
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#FFD700]">
                  {photo.category}
                </span>
                <p className="font-serif text-sm text-[#FDFBF7] mt-1">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
