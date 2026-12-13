"use client";

import Image from "next/image";
import { Sun, CloudSun, Moon, ShieldPlus, Heart, Leaf, Quote, CheckCircle2 } from "lucide-react";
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

const routines = [
  { icon: <Sun className="h-6 w-6" />, title: "Morning Care", desc: "Early morning feeding with nutritious hay and fodder, followed by health check-ups and cleaning of the shelters." },
  { icon: <CloudSun className="h-6 w-6" />, title: "Daytime Activities", desc: "Cows are allowed to graze in the open pastures under supervision, with access to shade and water." },
  { icon: <Moon className="h-6 w-6" />, title: "Evening Routine", desc: "Evening feeding, medical treatments if needed, and securing the cows in shelters for the night for protection." },
];

export default function OurCowsPage() {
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
            Our Cows
          </h1>
          <p className="font-serif italic text-xs lg:text-sm text-[#E8D3B4]">
            Meet the divine Gow matas under our care and protection
          </p>
        </div>
      </section>

      {/* --- SACRED BEINGS & FACILITY --- */}
      <section className="relative w-full py-16 px-6 lg:px-8 bg-[#1A0703]">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#FFD700] mb-4">The Sacred Beings We Protect</h2>
              <div className="h-[2px] w-16 bg-[#D4AF37] mb-6" />
              <div className="space-y-4 font-sans text-sm lg:text-base text-[#E8D3B4] leading-relaxed">
                <p>At Sri Vijaya Lakshmi Gow Samrakshana Trust, we currently shelter and care for more than <strong className="text-[#FDFBF7]">100 cows</strong>. Most of these cows were abandoned by their owners after they stopped giving milk or became old. Many were rescued from roads where they were vulnerable to accidents or from falling into the hands of butchers.</p>
                <p>According to our ancient texts, the cow is sacred and considered the mother of the universe. Our goshala is dedicated to protecting these divine beings and providing them with dignity and care for their entire lifetime.</p>
              </div>

              <h2 className="font-serif text-xl lg:text-2xl font-bold text-[#FFD700] mt-10 mb-4">Our Facility</h2>
              <p className="font-sans text-sm lg:text-base text-[#E8D3B4] leading-relaxed mb-6">Our 8-acre facility provides ample space for our cows to roam freely and graze on fresh grass. We have constructed proper shelters to protect them from harsh weather conditions.</p>
              
              <ul className="space-y-3 font-sans text-sm text-[#FDFBF7]">
                {["Green pastures for grazing", "Covered shelters for protection", "Clean water sources", "Medical care facilities", "Feeding stations"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <Leaf className="h-4 w-4 text-[#D4AF37]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-[450px] w-full rounded-sm border-2 border-[#D4AF37]/40 overflow-hidden shadow-2xl">
              <Image src="https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101303/Our_Facility_sz9rcw.jpg" alt="Facility" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section id="gallery" className="relative w-full py-16 px-6 lg:px-8 bg-[#2B0E05] border-y border-[#D4AF37]/20 scroll-mt-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl lg:text-3xl font-black text-[#FDFBF7]">Gallery of Our Cow Family</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryImages.map((src, idx) => (
              <div key={idx} className="relative h-60 w-full group overflow-hidden border border-[#D4AF37]/40 rounded-sm shadow-md">
                <Image src={src} alt={`Gallery ${idx + 1}`} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- DAILY CARE & ROUTINE --- */}
      <section className="relative w-full py-16 px-6 lg:px-8 bg-[#1A0703]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#FFD700]">Daily Care and Routine</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {routines.map((routine, idx) => (
              <div key={idx} className="bg-[#2B0E05] border border-[#D4AF37]/30 p-8 text-center rounded-sm shadow-lg">
                <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-b from-[#D4AF37] to-[#8C6212] text-[#1A0703] mb-4 shadow-md">
                  {routine.icon}
                </div>
                <h3 className="font-serif text-base font-bold text-[#FDFBF7] mb-2">{routine.title}</h3>
                <p className="font-sans text-xs text-[#E8D3B4] leading-relaxed">{routine.desc}</p>
              </div>
            ))}
          </div>

          {/* Medical Care Plaque */}
          <div className="bg-gradient-to-b from-[#E6C762] via-[#D4AF37] to-[#B8860B] p-1 rounded-sm shadow-xl">
            <div className="bg-[#1A0703] border border-[#D4AF37]/40 p-8 flex flex-col md:flex-row gap-6 items-center">
              <ShieldPlus className="h-16 w-16 text-[#D4AF37] shrink-0" />
              <div>
                <h3 className="font-serif text-xl font-bold text-[#FDFBF7] mb-2">Medical Care</h3>
                <p className="font-sans text-xs text-[#E8D3B4] leading-relaxed mb-3">We have an experienced veterinary doctor who regularly checks our cows' health and provides necessary treatments.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 font-sans text-xs text-[#FDFBF7]">
                  {["Regular health check-ups", "Vaccination and deworming", "Treatment for injuries and illnesses", "Proper nutrition management", "Special care for elderly cows"].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#FFD700]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- VISITOR EXPERIENCES --- */}
      <section className="relative w-full py-16 px-6 lg:px-8 bg-[#2B0E05]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#FDFBF7]">Visitor Experiences</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#1A0703] border border-[#D4AF37]/30 p-6 rounded-sm relative">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-[#D4AF37] opacity-10" />
              <p className="font-sans italic text-xs text-[#E8D3B4] leading-relaxed mb-4">"Visiting this Goshala was a deeply spiritual experience. The care they provide to these abandoned cows is truly commendable. I've now adopted a cow and feel blessed to be part of this sacred service."</p>
              <p className="font-serif font-bold text-sm text-[#FFD700]">Ramesh Kumar</p>
              <p className="font-sans text-[11px] text-[#D4AF37]/70">Regular Visitor from Chennai</p>
            </div>
            <div className="bg-[#1A0703] border border-[#D4AF37]/30 p-6 rounded-sm relative">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-[#D4AF37] opacity-10" />
              <p className="font-sans italic text-xs text-[#E8D3B4] leading-relaxed mb-4">"I brought my children to the goshala to teach them about our tradition of cow protection. They were so happy to interact with the cows and learn about their importance in our culture."</p>
              <p className="font-serif font-bold text-sm text-[#FFD700]">Lakshmi Devi</p>
              <p className="font-sans text-[11px] text-[#D4AF37]/70">Mother of two from Thiruthani</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}