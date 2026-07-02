import SobreHero from "@/components/sections/sobre/sobre-hero";
import SobreQuote from "@/components/sections/sobre/sobre-quote";
import SobreJourney from "@/components/sections/sobre/sobre-journey";
import SobreStack from "@/components/sections/sobre/sobre-stack";
import Footer from "@/components/sections/footer";

export default function Sobre() {
  return (
    <main className="flex flex-col gap-3 p-3">
      <SobreHero />
      <SobreQuote />
      <SobreJourney />
      <SobreStack />
      <div className="h-4" />
      <Footer />
    </main>
  );
}
