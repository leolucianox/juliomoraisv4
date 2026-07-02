import TrabalhosHero from "@/components/sections/trabalhos/trabalhos-hero";
import TrabalhosGrid from "@/components/sections/trabalhos/trabalhos-grid";
import TrabalhosPricing from "@/components/sections/trabalhos/trabalhos-pricing";
import TrabalhosSteps from "@/components/sections/trabalhos/trabalhos-steps";
import TrabalhosWhy from "@/components/sections/trabalhos/trabalhos-why";
import Ticker from "@/components/ticker";
import Footer from "@/components/sections/footer";

export default function Trabalhos() {
  return (
    <div className="flex flex-col gap-3 p-3">
      <TrabalhosHero />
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
        duration={26}
      />
      <TrabalhosGrid />
      <TrabalhosPricing />
      <TrabalhosSteps />
      <TrabalhosWhy />
      <div className="h-4" />
      <Footer />
    </div>
  );
}
