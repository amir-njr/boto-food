import FoodCard from "../modules/FoodCard";
import Title from "../modules/Title";

const MenuPage = ({ data }) => {
  return (
    <div className="space-y-10 py-20">
      <Title text="Menu" />

      <section className="flex flex-wrap gap-10">
        {data.map((food) => (
          <FoodCard key={food.id} {...food} />
        ))}
      </section>
    </div>
  );
};

export default MenuPage;
