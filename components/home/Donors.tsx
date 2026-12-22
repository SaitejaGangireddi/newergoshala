"use client";

import Image from "next/image";
import Link from "next/link";
import { Award, MapPin, Building2, HeartHandshake } from "lucide-react";
import { PATRON_DONORS, FEATURED_IMAGES } from "@/data/goshala";

export default function Donors() {
  return (
    <section className="relative w-full bg-[#1A0703] py-24 px-6 lg:px-8 border-y border-[#D4AF37]/20">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4AF37] mb-3">
            With Deep Gratitude
          </span>
          <h2 className="font-serif text-3xl lg:text-5xl font-black text-[#FDFBF7] tracking-tight drop-shadow-lg">
            Our Pillar Donors & Patrons
          </h2>
          <div className="mt-5 flex items-center gap-4 opacity-90">
            <div className="h-[2px] w-20 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="h-3 w-3 rotate-45 bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
            <div className="h-[2px] w-20 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
          <p className="mt-6 max-w-2xl font-sans text-sm lg:text-base text-[#E8D3B4] leading-relaxed">
            Their selfless generosity has built shelters, strengthened our goshala, and inspired our entire community in serving Gow Mata.
          </p>
        </div>

        {/* Donor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {PATRON_DONORS.map((donor, idx) => (
            <div
              key={idx}
              className="relative bg-[#2B0E05] border border-[#D4AF37]/40 p-8 rounded-sm flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <div className="absolute inset-2 border border-[#D4AF37]/10 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-b from-[#D4AF37] to-[#8C6212] text-[#1A0703] shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                    <Award className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <span className="font-serif text-lg font-black text-[#FFD700] bg-[#1A0703] px-3 py-1 border border-[#D4AF37]/40 rounded-sm">
                    {donor.amount}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#FDFBF7] mb-2">
                  {donor.name}
                </h3>

                <div className="space-y-1.5 mb-5 font-sans text-xs text-[#E8D3B4]/90">
                  {donor.organization && (
                    <p className="flex items-center gap-2">
                      <Building2 className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                      <span>{donor.organization}</span>
                    </p>
                  )}
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                    <span>{donor.location}</span>
                  </p>
                </div>

                <p className="font-serif text-xs uppercase tracking-wider text-[#FFD700] mb-2">
                  {donor.contribution}
                </p>
                <p className="font-sans text-sm text-[#E8D3B4] leading-relaxed">
                  {donor.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Ceremony Photo ("This photo is must") */}
        <div className="bg-[#2B0E05] border-2 border-[#D4AF37]/40 p-6 lg:p-10 rounded-sm shadow-2xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="relative h-[300px] lg:h-[360px] w-full rounded-sm border border-[#D4AF37]/40 overflow-hidden shadow-xl">
            <Image
              src={FEATURED_IMAGES.ceremonyMustInclude}
              alt="Bhoomi Pooja and Inauguration Ceremony"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-[#FFD700] text-xs uppercase tracking-widest mb-3">
              <HeartHandshake className="h-4 w-4" />
              <span>Join This Sacred Seva</span>
            </div>
            <h3 className="font-serif text-2xl lg:text-3xl font-bold text-[#FDFBF7] mb-4">
              Built With Devotion & Community Support
            </h3>
            <p className="font-sans text-sm lg:text-base text-[#E8D3B4] leading-relaxed mb-6">
              From dedicated dry fodder storage sheds to expanded shelters and daily feeding, every milestone at Sri Vijaya Lakshmi Gow Samrakshana Trust stands as a blessing from generous devotees and patrons.
            </p>
            <Link
              href="/support-us"
              className="inline-block px-8 py-3 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#1A0703] text-xs font-black uppercase tracking-[0.18em] rounded-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)]"
            >
              Contribute to the Goshala
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
