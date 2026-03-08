import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import AthleteSection from "../components/AthleteSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />
      <Hero />
      <FeaturedProducts />
      <AthleteSection />
      <Footer />
    </main>
  );
}