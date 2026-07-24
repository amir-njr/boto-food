// Constants
import { WHY_US_CARDS_INFO } from "../constants/constants";
// Modules
import WhyUsCard from "../modules/WhyUsCard";

const WhyUs = () => {
  return (
    <div className="space-y-10">
      <h1 className="text-lime-600 font-bold text-xl">WhyUs?</h1>
      <section className="flex justify-between">
        {WHY_US_CARDS_INFO.map((i) => (
          <WhyUsCard key={i.id} title={i.title} icon={i.icon} />
        ))}
      </section>
    </div>
  );
};

export default WhyUs;
