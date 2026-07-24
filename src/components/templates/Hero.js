import Image from "next/image";
// Modules
import Title from "../modules/Title";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="flex items-center mt-10">
      <section className="basis-1/2 space-y-8">
        <Title text="BotoFood" />
        <p className="font-bold">Food Delivery And Takeout!</p>

        <p>
          BotoFood is online food ordering and delivery platform lunched by Uber
          in 2014.Meals are delivered by couriers using cars, scooters , bikes ,
          or on foot
        </p>

        <Link href="/menu" className="bg-lime-600 text-white px-4 py-2 rounded-lg">
          See All
        </Link>
      </section>
      <section className="basis-1/2 flex justify-end">
        <Image src="/img/banner.png" width={600} height={200} alt="banner" />
      </section>
    </div>
  );
};

export default Hero;
