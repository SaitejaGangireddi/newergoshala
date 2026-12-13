"use client";

import Image from "next/image";

const leaders = [
  {
    name: "Sri Shivananda Swamigal",
    role: "Spiritual Guide & Head of Guru Parampara",
    description: "Under the divine guidance of Sri Shivananda Swamigal, our Gowshala operates with spiritual principles and Vedic traditions at its core. Swamiji's vision ensures that we maintain the highest standards of care for our sacred Gow matas.",
    image: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786099199/Sri_Shivananda_Swamigal_hdtqgr.jpg",
  },
  {
    name: "Sri Suresh Sharma",
    role: "Managing Trustee",
    description: "Dedicated to the day-to-day operations of our Gowshala, Sri Suresh Sharma oversees all aspects of cow care, facility maintenance, and outreach efforts. His commitment ensures that every cow receives the attention and respect they deserve.",
    image: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786099200/Sri_Suresh_Sharma_uoxjsk.jpg",
  }
];

export default function Leadership() {
  return (
    <section className="relative w-full bg-[#1A0703] py-24 px-6 lg:px-8 border-b-4 border-[#8B5A19]">
      {/* Background Glow Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37] via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto max-w-5xl relative z-10">
        
        {/* Grandeur Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="flex items-center gap-3 mb-4 text-[#FFD700] drop-shadow-[0_2px_8px_rgba(212,175,55,0.6)]">
            <span className="text-sm">❖</span>
            <span className="text-xl">🪔</span>
            <span className="text-sm">❖</span>
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-black text-[#FDFBF7] tracking-tight drop-shadow-lg">
            Our Leadership
          </h2>
          <div className="mt-6 flex items-center gap-4 opacity-90">
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="h-3 w-3 rotate-45 bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
            <div className="h-[2px] w-24 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* Leadership Cards List */}
        <div className="flex flex-col gap-12">
          {leaders.map((leader, index) => (
            <div 
              key={index} 
              className="group relative flex flex-col md:flex-row bg-[#2B0E05] border-2 border-[#D4AF37]/50 shadow-[0_10px_30px_rgba(0,0,0,0.8)] rounded-sm overflow-hidden"
            >
              {/* Inner Gold Frame */}
              <div className="absolute inset-2 border border-[#D4AF37]/20 pointer-events-none z-10" />
              
              {/* Image Section */}
              <div className="relative w-full md:w-[40%] h-72 md:h-auto border-b md:border-b-0 md:border-r border-[#D4AF37]/40 overflow-hidden">
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0703]/80 via-transparent to-transparent opacity-80" />
              </div>

              {/* Text Content Section */}
              <div className="relative w-full md:w-[60%] p-8 lg:p-12 flex flex-col justify-center">
                {/* Corner Ornaments */}
                <span className="absolute top-4 right-4 text-[#D4AF37] text-xs opacity-50">❖</span>
                <span className="absolute bottom-4 right-4 text-[#D4AF37] text-xs opacity-50">❖</span>
                
                <h3 className="font-serif text-3xl lg:text-4xl font-bold text-[#FDFBF7] mb-2 drop-shadow-md">
                  {leader.name}
                </h3>
                <p className="font-sans text-xs lg:text-sm font-black text-[#FFD700] tracking-[0.2em] uppercase mb-6">
                  {leader.role}
                </p>
                <div className="h-[1px] w-full bg-gradient-to-r from-[#D4AF37]/70 to-transparent mb-6" />
                <p className="font-sans text-[16px] text-[#E8D3B4] leading-relaxed">
                  {leader.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}