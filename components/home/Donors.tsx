"use client";

const donors = [
  { name: "Mr. Palla Yesu Babu", location: "Bhimavaram", contribution: "Donating ₹50,000 every month for Gow Sevak salary" },
  { name: "Mr. and Mrs. Swapna Sreekar", location: "USA", contribution: "Giving ₹3 lakh every year for grass" },
  { name: "Mr. Srinivasa Moorthy", location: "Adambakkam, Chennai", contribution: "Providing 15 bags of fodder every month" },
  { name: "Mrs. Swarnam", location: "Adayar, Chennai", contribution: "Contributing ₹5,000 monthly for maintenance" },
  { name: "Mr. Agarwal", location: "Anna Nagar, Chennai", contribution: "Providing 3 bags of fodder every month" },
  { name: "Mr. Pavan", location: "Rajahmundry", contribution: "Donated ₹25,000 for the Gowshala" },
  { name: "Mr. Pavan Bala", location: "Mythri Constructions and Mining, Vishakapatnam", contribution: "Constructed a shed for Gow Matas and donated a grass chopping machine" },
  { name: "Mr. Anantha Padmanabhan", location: "NAC Jewellers, Chennai", contribution: "Constructed a shed and provided 500 bundles of grass" },
  { name: "Mr. Ananth", location: "Vummidi Group", contribution: "Helped with 500 bundles of dry grass during heavy rains" },
];

export default function Donors() {
  return (
    <section className="relative w-full bg-[#2B0E05] py-24 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="flex items-center gap-3 mb-4 text-[#FFD700] drop-shadow-[0_2px_8px_rgba(212,175,55,0.6)]">
            <span className="text-sm">❖</span>
            <span className="text-xl">🪔</span>
            <span className="text-sm">❖</span>
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-black text-[#FDFBF7] tracking-tight">
            Our Generous Donors
          </h2>
          <div className="mt-6 flex items-center gap-4 opacity-90">
            <div className="h-[2px] w-24 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="h-3 w-3 rotate-45 bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
            <div className="h-[2px] w-24 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* Donors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {donors.map((donor, idx) => (
            <div 
              key={idx} 
              className="relative bg-[#1A0703] border border-[#D4AF37]/20 p-8 rounded-sm shadow-lg hover:border-[#D4AF37]/60 transition-colors duration-300"
            >
              {/* Left Gold Accent Bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#FFD700] to-[#8C6212] rounded-l-sm shadow-[0_0_10px_#D4AF37]" />
              
              <h3 className="font-serif text-xl font-bold text-[#FDFBF7] mb-1 ml-3">
                {donor.name}
              </h3>
              <p className="font-sans text-xs font-bold tracking-widest uppercase text-[#D4AF37] mb-4 ml-3">
                {donor.location}
              </p>
              <div className="h-[1px] w-full bg-[#D4AF37]/10 mb-4 ml-3" />
              <p className="font-sans text-[15px] text-[#E8D3B4] leading-relaxed ml-3">
                {donor.contribution}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}