import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CatchPokemon from "@/components/CatchPokemon";
import ItemsSection from "@/components/ItemsSection";
import TeamRocket from "@/components/TeamRocket";
import NewsSection from "@/components/NewsSection";
import DownloadSection from "@/components/DownloadSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CatchPokemon />
      <ItemsSection />
      <TeamRocket />
      <NewsSection />
      <DownloadSection />
      <Footer />
    </main>
  );
}
