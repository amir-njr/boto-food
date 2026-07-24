import Link from "next/link";
// Icon
import Location from "../icons/Location";
import Dollar from "../icons/Dollar";

const FoodCard = (props) => {
  const { id, name, price, details, discount } = props;

  return (
    <div className="flex flex-col gap-4 border border-slate-200 p-2 rounded-md relative">
      <img className="w-60 h-40 rounded-md" src={`/img/${id}.jpeg`} />
      <section className="flex justify-between items-center ">
        <h1 className="text-lime-600 font-semibold">{name}</h1>
        <span className="flex items-center">
          <Location />
          <span>{details[0].Cuisine}</span>
        </span>
      </section>
      <section className="flex items-center">
        <Dollar />
        <span>
          {discount ? (
            <span className={`${discount && "text-red-500"}`}>
              {(price * (100 - discount)) / 100}
            </span>
          ) : (
            <span>{price}</span>
          )}
          $
        </span>
      </section>

      <Link
        href={`/menu/${id}`}
        className="bg-lime-600 text-white w-full text-center py-1 rounded-lg"
      >
        See Details
      </Link>
      {discount ? (
        <span className="absolute bg-red-600 text-white p-1 rounded border-2 left-3 top-3">
          {discount}%
        </span>
      ) : null}
    </div>
  );
};

export default FoodCard;
