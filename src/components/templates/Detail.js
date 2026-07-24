import Dollar from "../icons/Dollar";
import Location from "../icons/Location";
import Title from "../modules/Title";

const Detail = ({ data }) => {
  const {
    id,
    name,
    price,
    discount,
    introduction,
    details,
    ingredients,
    recipe,
  } = data;
  return (
    <div className="space-y-20 py-20">
      <Title text="Details" />
      <section className="flex gap-4">
        <img src={`/img/${id}.jpeg`} alt="Photo" className="w-90 rounded-md" />
        <div className="flex flex-col justify-between">
          <h1 className="text-lime-600 text-4xl font-bold">{name}</h1>
          <span className="flex items-center">
            <Location />
            {details[0].Cuisine}
          </span>
          <div className="flex items-center">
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
          </div>
        </div>
      </section>
      <p className="font-bold">{introduction}</p>

      <section className="space-y-8">
        <h1 className="text-lime-600 text-4xl font-bold">Details</h1>
        <ul className="list-disc list-inside marker:text-lime-500 leading-8">
          {details.map((i, index) => (
            <li key={index} className="space-x-4">
              <span className="font-bold">{Object.keys(i)}:</span>
              <span className="text-gray-700">{i[Object.keys(i)]}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-8">
        <h1 className="text-lime-600 text-4xl font-bold">Ingredients</h1>
        <ul className="list-disc list-inside marker:text-lime-500 leading-8">
          {ingredients.map((i, index) => (
            <li key={index} className="space-x-4">
              <span className="font-bold">{i}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-8">
        <h1 className="text-lime-600 text-4xl font-bold">recipe</h1>
        <section>
          {recipe.map((i, index) => (
            <div
              key={index}
              className={`${index % 2 === 0 ? "bg-lime-300" : "bg-lime-200"} flex items-center gap-4 p-4`}
            >
              <span className="text-3xl font-black">{index + 1}</span>
              <p>{i}</p>
            </div>
          ))}
        </section>
      </section>

      <button className="bg-lime-500 w-full p-4 text-white font-bold rounded-md">
        Add To Cart
      </button>
    </div>
  );
};

export default Detail;
