"use client";

export default function About() {
  return (
    <section className="relative w-full bg-[#2B0E05] py-24 px-6 lg:px-8 border-y-4 border-[#B8860B] overflow-hidden shadow-2xl">
      
      {/* Dark Temple Background Gradient & Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A0703] to-[#2B0E05] pointer-events-none" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4AF37] via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto max-w-4xl text-center relative z-10">
        
        {/* Grandeur Section Heading */}
        <div className="flex flex-col items-center justify-center mb-12">
          <div className="flex items-center gap-3 mb-4 text-[#FFD700] drop-shadow-[0_2px_8px_rgba(212,175,55,0.6)]">
            <span className="text-sm">❖</span>
            <span className="text-xl">🪔</span>
            <span className="text-sm">❖</span>
          </div>
          <h2 className="font-serif text-4xl lg:text-6xl font-black text-[#FDFBF7] tracking-tight drop-shadow-lg">
            Our Mission
          </h2>
          <div className="mt-6 flex items-center gap-4 opacity-90">
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="h-3 w-3 rotate-45 bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
            <div className="h-[2px] w-24 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-8 font-sans text-base lg:text-lg text-[#E8D3B4] leading-relaxed drop-shadow-sm">
          <p>
            Sri Vijaya Lakshmi Gow Samrakshana Trust is dedicated to rescuing, rehabilitating, and protecting abandoned desi cows. Located on SH 106, 17km from Thiruthani towards Podaturpet, our goshala provides a safe haven for cows that have been abandoned by their owners, often after they stop giving milk.
          </p>
          <p>
            Currently, we are caring for around <strong className="text-[#FFD700] font-bold text-xl tracking-wide">100 Gow matas</strong>, treating them with the respect and dignity they deserve in our Indian tradition. Our 8-acre facility provides green pastures for grazing and proper shelter for all our rescued cows.
          </p>
          
          {/* Highlighted Golden Plaque Box */}
          <div className="mt-14 relative bg-gradient-to-b from-[#E6C762] via-[#D4AF37] to-[#B8860B] p-1 rounded-sm shadow-[0_8px_30px_rgba(212,175,55,0.15)]">
            <div className="bg-[#1A0703] border border-[#D4AF37]/40 p-8 lg:p-12 relative">
              
              {/* Corner Ornaments */}
              <span className="absolute top-3 left-3 text-[#D4AF37] text-sm opacity-80">❖</span>
              <span className="absolute top-3 right-3 text-[#D4AF37] text-sm opacity-80">❖</span>
              <span className="absolute bottom-3 left-3 text-[#D4AF37] text-sm opacity-80">❖</span>
              <span className="absolute bottom-3 right-3 text-[#D4AF37] text-sm opacity-80">❖</span>
              
              <p className="text-[#FDFBF7] font-medium leading-relaxed text-lg">
                This Gowshala is maintained and run by Saints and Veda Pandits who are deeply committed to the protection of these sacred animals. <br/><br/>
                <span className="font-serif font-black text-[#FFD700] text-xl lg:text-2xl tracking-widest uppercase drop-shadow-md">
                  The esteemed Sri Shivananda Swamigal<br/>Guru Parampara
                </span> 
                <br/><br/>
                is in charge of this Gowshala, continuing the sacred tradition of cow protection and ensuring that our activities align with Vedic principles.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}