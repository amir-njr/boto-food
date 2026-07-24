import Link from "next/link";

const GuideBtn = ({ text, href }) => {
  return (
    <Link
      className="px-6 py-2 shadow-2xl rounded-xl shadow-slate-800 font-bold"
      href={href}
    >
      {text}
    </Link>
  );
};

export default GuideBtn;
