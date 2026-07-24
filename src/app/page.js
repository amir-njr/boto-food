import Companies from "@/components/templates/Companies";
import Guide from "@/components/templates/Guide";
import Hero from "@/components/templates/Hero";
import Instruction from "@/components/templates/Instruction";
import Restrictions from "@/components/templates/Restrictions";
import WhoWeAre from "@/components/templates/WhoWeAre";
import WhyUs from "@/components/templates/WhyUs";

export default function Home() {
  return (
    <div className="space-y-20">
      <Hero />
      <WhyUs />
      <WhoWeAre />
      <Companies />
      <Instruction />
      <Guide />
      <Restrictions />
    </div>
  );
}
