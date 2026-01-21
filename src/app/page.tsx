import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import NewsSection from "@/components/NewsSection";
import ItemsSection from "@/components/ItemsSection";
import TeamRocket from "@/components/TeamRocket";
import CatchPokemon from "@/components/CatchPokemon";
import DownloadSection from "@/components/DownloadSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <NewsSection />
      <ItemsSection />
      <TeamRocket />
      <CatchPokemon />
      <DownloadSection />
      <Footer />
    </>
  );
}
