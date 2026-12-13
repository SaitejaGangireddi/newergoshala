"use client";

import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const galleryImages = [
  "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101302/Gallery_of_Our_Cow_Family_7_vh6tqn.jpg",
  "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101301/Gallery_of_Our_Cow_Family_6_hvjuwk.jpg",
  "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101301/Gallery_of_Our_Cow_Family_5_fk1ur2.jpg",
  "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101301/Gallery_of_Our_Cow_Family_3_onbcbd.jpg",
  "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101300/Gallery_of_Our_Cow_Family_2_btronu.jpg",
  "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101300/Gallery_of_Our_Cow_Family_4_eacrzu.jpg",
  "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101300/Gallery_of_Our_Cow_Family_1_dyrhwm.jpg",
  "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101301/Gallery_of_Our_Cow_Family_5_fk1ur2.jpg",
];

export default function GalleryPage() {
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
            Gallery of Our Cow Family
          </h1>
          <p className="font-serif italic text-xs lg:text-sm text-[#E8D3B4]">
            A glimpse into the daily life and shelter of our sacred Gow matas
          </p>
        </div>
      </section>

      {/* --- GALLERY GRID SECTION --- */}
      <section className="relative w-full py-16 px-6 lg:px-8 bg-[#1A0703]">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((src, idx) => (
              <div key={idx} className="relative h-72 w-full group overflow-hidden border-2 border-[#D4AF37]/40 rounded-sm shadow-xl">
                <Image 
                  src={src} 
                  alt={`Cow Gallery Image ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#D4AF37]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}