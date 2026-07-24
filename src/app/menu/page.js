import MenuPage from "@/components/templates/MenuPage";

export default async function menu() {
  const res = await fetch("http://localhost:4000/data", {
    next: { revalidate: 1 * 60 * 60 },
  });
  const data = await res.json();

  return <MenuPage data={data} />;
}
