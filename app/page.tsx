import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Leadership from "@/components/home/Leadership";
import Services from "@/components/home/Services";
import Donate from "@/components/home/Donate";
import Donors from "@/components/home/Donors";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col bg-[#FDFBF7]">
      <Navbar />
      <Hero />
      <About />
      <Leadership />
      <Services />
      <Donate />
      <Donors />
      <Footer />
    </main>
  );
}