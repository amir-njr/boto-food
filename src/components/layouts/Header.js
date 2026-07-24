import Link from "next/link";

const Header = () => {
  return (
    <header className="flex items-center justify-between py-4">
      <Link className="text-lime-600 font-bold" href="/">
        BotoFood
      </Link>

      <section className="space-x-4">
        <Link href="/menu">Menu</Link>
        <Link href="/categories">Categories</Link>
      </section>
    </header>
  );
};

export default Header;
