"use client";

import Image from "next/image";

const initiatives = [
  {
    title: "Rescue & Rehabilitation",
    description: "We rescue abandoned cows from roads and highways, saving them from potential accidents and butchers. Each rescued cow receives immediate medical attention and care.",
    image: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786099209/Rescue_Rehabilitation_gpieh6.jpg", 
  },
  {
    title: "Care & Protection",
    description: "Our cows receive nutritious food, clean water, regular health check-ups, and a loving environment. We have an experienced veterinary doctor to ensure their well-being.",
    image: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786099191/Care_Protection_qk1lz3.jpg",
  },
  {
    title: "Education & Awareness",
    description: "We educate visitors about the cultural and spiritual significance of cows and the importance of their protection in our tradition and ecosystem.",
    image: "https://res.cloudinary.com/dmkjnuolr/image/upload/v1786099198/Education_Awareness_bhsnqo.jpg",
  }
];

export default function Services() {
  return (
    <section className="relative w-full bg-gradient-to-b from-[#2B0E05] to-[#1A0703] py-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Grandeur Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="flex items-center gap-3 mb-4 text-[#FFD700] drop-shadow-[0_2px_8px_rgba(212,175,55,0.6)]">
            <span className="text-sm">❖</span>
            <span className="text-xl">🪔</span>
            <span className="text-sm">❖</span>
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-black text-[#FDFBF7] tracking-tight drop-shadow-lg">
            Our Key Initiatives
          </h2>
          <div className="mt-6 flex items-center gap-4 opacity-90">
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="h-3 w-3 rotate-45 bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
            <div className="h-[2px] w-24 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {initiatives.map((item, index) => (
            <div 
              key={index} 
              className="group relative flex flex-col bg-[#1A0703] border-2 border-[#D4AF37]/40 rounded-sm overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:border-[#FFD700]/80 transition-all duration-500"
            >
              {/* Image Header */}
              <div className="relative h-64 w-full border-b-2 border-[#D4AF37]/40 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0703] via-transparent to-transparent opacity-90" />
              </div>

              {/* Text Content */}
              <div className="relative p-8 text-center flex-grow flex flex-col">
                <h3 className="font-serif text-2xl font-bold text-[#FFD700] mb-4 drop-shadow-sm">
                  {item.title}
                </h3>
                <p className="font-sans text-[15px] text-[#E8D3B4] leading-relaxed flex-grow">
                  {item.description}
                </p>
                {/* Gold Accent Line at Bottom */}
                <div className="mx-auto mt-8 h-[2px] w-16 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}