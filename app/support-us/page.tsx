"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  Building2,
  QrCode,
  CheckCircle2,
  Cake,
  CircleDot,
  Sparkles,
  Star,
  Award,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SEVA_TIERS, TRUST_INFO } from "@/data/goshala";

const sponsorOccasions = [
  { icon: <Cake className="h-5 w-5 text-[#FFD700]" />, label: "Birthdays" },
  { icon: <CircleDot className="h-5 w-5 text-[#FFD700]" />, label: "Anniversaries" },
  { icon: <Sparkles className="h-5 w-5 text-[#FFD700]" />, label: "In Memory" },
  { icon: <Star className="h-5 w-5 text-[#FFD700]" />, label: "Festivals" },
  { icon: <Award className="h-5 w-5 text-[#FFD700]" />, label: "Achievements" },
];

export default function SupportUsPage() {
  const paymentRef = useRef<HTMLDivElement>(null);
  const scrollToPayment = () =>
    paymentRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="min-h-screen w-full flex flex-col bg-[#1A0703]">
      <Navbar />

      {/* --- SLIM COMPACT HERO --- */}
      <section className="relative w-full bg-[#2B0E05] py-7 px-6 border-b-2 border-[#8C6212] flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37] via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2 mb-1.5 text-[#FFD700] text-[10px]">
            <span>❖</span>
            <span>🪔</span>
            <span>❖</span>
          </div>
          <h1 className="font-serif text-2xl lg:text-3xl font-black text-[#FDFBF7] tracking-tight mb-1">
            Support Our Mission
          </h1>
          <p className="font-serif italic text-xs lg:text-sm text-[#E8D3B4]">
            We need around {TRUST_INFO.monthlyTarget} per month to care for our Gow Matas
          </p>
        </div>
      </section>

      {/* --- WAYS TO SUPPORT & TIERS --- */}
      <section className="relative w-full py-16 px-6 lg:px-8 bg-[#1A0703]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#FFD700] mb-3">
              Ways to Support
            </h2>
            <div className="h-[2px] w-16 bg-[#D4AF37] mx-auto mb-4" />
            <p className="font-sans text-xs lg:text-sm text-[#E8D3B4] leading-relaxed">
              Your generous support helps us continue our mission of protecting abandoned cows and providing them with proper care, medical attention, and shelter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {SEVA_TIERS.map((tier, idx) => (
              <div
                key={idx}
                className="relative bg-[#2B0E05] border border-[#D4AF37]/30 p-6 rounded-sm flex flex-col justify-between shadow-xl"
              >
                <div>
                  <h3 className="font-serif text-2xl font-black text-[#FFD700] mb-1">
                    {tier.amount}
                  </h3>
                  <h4 className="font-serif text-base font-bold text-[#FDFBF7] mb-2">
                    {tier.title}
                  </h4>
                  <p className="font-sans text-xs text-[#E8D3B4] leading-relaxed mb-6">
                    {tier.desc}
                  </p>
                </div>
                <button
                  onClick={scrollToPayment}
                  className="w-full py-2.5 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#1A0703] text-xs font-black uppercase tracking-wider rounded-sm cursor-pointer"
                >
                  Donate {tier.amount}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ADOPT A COW SECTION --- */}
      <section className="relative w-full py-16 px-6 lg:px-8 bg-[#2B0E05] border-y border-[#D4AF37]/20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl lg:text-3xl font-black text-[#FDFBF7]">
              Adopt a Gow Mata
            </h2>
          </div>
          <div className="bg-[#1A0703] border-2 border-[#D4AF37]/40 p-8 rounded-sm shadow-2xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-[260px] w-full rounded-sm border border-[#D4AF37]/40 overflow-hidden shadow-xl">
              <Image
                src="https://res.cloudinary.com/dmkjnuolr/image/upload/v1786101993/Adopt_a_Cow_jnms9w.png"
                alt="Adopt a Cow"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-sans text-xs lg:text-sm text-[#E8D3B4] leading-relaxed mb-4">
                By adopting a Gow Mata for{" "}
                <strong className="text-[#FFD700]">₹2,800 per month</strong>, you can help provide food, shelter, and medical care for an abandoned cow. As an adopter, you will:
              </p>
              <ul className="space-y-2 font-sans text-xs text-[#FDFBF7] mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#FFD700]" /> Receive photos and updates of your adopted cow
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#FFD700]" /> Be able to visit your cow at our goshala
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#FFD700]" /> Have your name displayed at our goshala
                </li>
              </ul>
              <button
                onClick={scrollToPayment}
                className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#1A0703] text-xs font-black uppercase tracking-wider rounded-sm cursor-pointer"
              >
                Adopt a Gow Mata Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SPONSOR A DAY SECTION --- */}
      <section className="relative w-full py-16 px-6 lg:px-8 bg-[#1A0703]">
        <div className="mx-auto max-w-6xl">
          <div className="bg-[#2B0E05] border border-[#D4AF37]/40 p-8 rounded-sm shadow-2xl text-center">
            <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#FFD700] mb-3">
              Sponsor a Day
            </h2>
            <p className="font-sans text-xs lg:text-sm text-[#E8D3B4] leading-relaxed mb-6 max-w-xl mx-auto">
              You can sponsor one day&apos;s expenditure (
              <strong className="text-[#FFD700]">₹9,000</strong>) for all the Gow Matas in our goshala for occasions like:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
              {sponsorOccasions.map((occ, idx) => (
                <div
                  key={idx}
                  className="bg-[#1A0703] border border-[#D4AF37]/30 p-3 rounded-sm flex flex-col items-center justify-center gap-2"
                >
                  <div className="p-2 bg-[#2B0E05] rounded-full border border-[#D4AF37]/40">
                    {occ.icon}
                  </div>
                  <span className="font-serif text-xs font-bold text-[#FDFBF7]">
                    {occ.label}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={scrollToPayment}
              className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#1A0703] text-xs font-black uppercase tracking-wider rounded-sm cursor-pointer"
            >
              Sponsor a Day
            </button>
          </div>
        </div>
      </section>

      {/* --- PAYMENT METHODS SECTION (Scanner unchanged) --- */}
      <div ref={paymentRef} className="scroll-mt-10">
        <section className="relative w-full py-16 px-6 lg:px-8 bg-[#2B0E05] border-y border-[#D4AF37]/20">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl lg:text-3xl font-black text-[#FDFBF7]">
                Payment Methods
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-[#1A0703] border border-[#D4AF37]/40 p-6 rounded-sm">
                <h3 className="font-serif text-lg font-bold text-[#FFD700] mb-3 flex items-center gap-2">
                  <Building2 className="h-5 w-5" /> Bank Transfer
                </h3>
                <div className="space-y-2 font-sans text-xs text-[#E8D3B4]">
                  <p>
                    <strong className="text-[#FFD700]">Account Name:</strong>{" "}
                    {TRUST_INFO.name}
                  </p>
                  <p>
                    <strong className="text-[#FFD700]">Bank:</strong> SBI, Thiruthani Branch
                  </p>
                  <p>
                    <strong className="text-[#FFD700]">IFSC Code:</strong> SBIN0000777
                  </p>
                  <p>
                    <strong className="text-[#FFD700]">Account Number:</strong> 41458194512
                  </p>
                </div>
              </div>
              <div className="bg-[#1A0703] border border-[#D4AF37]/40 p-6 rounded-sm flex flex-col items-center text-center">
                <h3 className="font-serif text-lg font-bold text-[#FFD700] mb-3 flex items-center gap-2">
                  <QrCode className="h-5 w-5" /> UPI Payment
                </h3>
                <div className="relative h-36 w-36 bg-white p-1 rounded-sm mb-3 border border-[#D4AF37]">
                  <Image
                    src={TRUST_INFO.upiQrUrl}
                    alt="QR"
                    fill
                    className="object-contain"
                  />
                </div>
                <p className="font-mono text-xs text-[#FFD700] bg-[#2B0E05] px-3 py-1 border border-[#D4AF37]/40 rounded">
                  UPI ID: {TRUST_INFO.upiId}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* --- CONTACT SECTION --- */}
      <div id="contact" className="scroll-mt-10">
        <section className="relative w-full py-16 px-6 lg:px-8 bg-[#1A0703]">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-serif text-2xl lg:text-3xl font-black text-[#FDFBF7] mb-4">
              Contact Us
            </h2>
            <p className="font-sans text-xs text-[#E8D3B4]">
              {TRUST_INFO.address} | Phone: {TRUST_INFO.phones} | Email:{" "}
              <a
                href={`mailto:${TRUST_INFO.email}`}
                className="text-[#FFD700] underline"
              >
                {TRUST_INFO.email}
              </a>
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
