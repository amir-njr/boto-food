import Detail from "@/components/templates/Detail";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const res = await fetch("http://localhost:4000/data");

  const data = await res.json();

  return data.slice(0, 10).map((item) => ({
    foodId: String(item.id),
  }));
}

export const dynamicParams = true;

async function getItemData(id) {
  const res = await fetch(`http://localhost:4000/data/${id}`);
  return res.json();
}

export default async function detailPage({ params }) {
  const { foodId } = await params;

  const data = await getItemData(foodId);

  if (!data || !data.id) {
    notFound();
  }

  return <Detail data={data} />;
}
