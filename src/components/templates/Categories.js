"use client";

// Hook
import { useState } from "react";
import { useRouter } from "next/navigation";
// Modules
import Title from "../modules/Title";
import FoodCard from "../modules/FoodCard";

const Categories = ({ filteredData }) => {
  const [query, setQuery] = useState({ difficulty: "", time: "" });
  const router = useRouter();

  const changeHandler = (e) => {
    setQuery({ ...query, [e.target.name]: e.target.value });
  };

  const searchHandler = () => {
    const params = new URLSearchParams();

    if (query.difficulty) params.set("difficulty", query.difficulty);
    if (query.time) params.set("time", query.time);

    router.push(`/categories?${params.toString()}`);
  };
  return (
    <div className="py-20 space-y-8">
      <Title text="Categories" />

      <section className="flex gap-8">
        <select
          onChange={changeHandler}
          value={query.difficulty}
          name="difficulty"
          className="text-lime-600 bg-slate-200 py-2 px-4 rounded-md shadow-2xl"
        >
          <option value="">Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <select
          onChange={changeHandler}
          value={query.time}
          name="time"
          className="text-lime-600 bg-slate-200 py-2 px-4 rounded-md shadow-2xl"
        >
          <option value="">Cooking Time</option>
          <option value="more">More Than 30 Min</option>
          <option value="less">Less Than 30 Min</option>
        </select>
        <button
          onClick={searchHandler}
          className="bg-lime-600 text-white rounded-md px-6 py-2"
        >
          Search
        </button>
      </section>

      <section className="flex flex-wrap gap-10">
        {filteredData.length ? (
          filteredData?.map((i) => <FoodCard key={i.id} {...i} />)
        ) : (
          <img src="/img/search.png" />
        )}
      </section>
    </div>
  );
};

export default Categories;
