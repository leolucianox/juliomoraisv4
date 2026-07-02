import Hero from "@/components/sections/hero";
import Ticker from "@/components/ticker";
import AboutPreview from "@/components/sections/about-preview";
import Social from "@/components/sections/social";
import TrabalhosGallery from "@/components/sections/trabalhos/trabalhos-gallery";
import Location from "@/components/sections/location";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="flex flex-col gap-3 p-3">
      <Hero />
      <AboutPreview />
      <Ticker
        bg="#9c1c1c"
        color="#f0f0f0"
        items={[
          "Old school tradicional",
          "Black work",
          "Blackout",
          "Cover-up",
          "Flash disponível",
          "Peças autorais",
        ]}
      />
      <Social />
      <Ticker
        bg="#9c1c1c"
        color="#f0f0f0"
        items={[
          "Traço firme",
          "Preto absoluto",
          "8 anos de estrada",
          "São Paulo",
          "Hora marcada",
          "Sem pressa",
        ]}
        duration={26}
      />
      <TrabalhosGallery />
      <Location />
      <div className="h-4" />
      <Footer />
    </main>
  );
}
