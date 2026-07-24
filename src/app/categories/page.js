import Categories from "@/components/templates/Categories";

const categories = async ({ searchParams }) => {
  const res = await fetch("http://localhost:4000/data", {
    cache: "no-store",
  });

  const data = await res.json();

  const { difficulty, time } = await searchParams;

  const filteredData = data.filter((item) => {
    const difficultyResult = item.details.filter(
      (i) => i.Difficulty && i.Difficulty === difficulty,
    );

    const timeResult = item.details.filter((i) => {
      const cookingTime = i["Cooking Time"] || "";
      const [timeDetail] = cookingTime.split(" ");
      if (time === "less" && timeDetail && +timeDetail <= 30) return i;
      else if (time === "more" && +timeDetail > 30) return i;
    });
    if (time && difficulty && timeResult.length && difficultyResult.length)
      return item;
    else if (!time && difficulty && difficultyResult.length) return item;
    else if (time && !difficulty && timeResult.length) return item;
  });

  return <Categories filteredData={filteredData} />;
};

export default categories;
