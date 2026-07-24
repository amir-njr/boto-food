const WhyUsCard = ({ title, icon }) => {
  return (
    <div className="p-4 flex flex-col justify-center items-center gap-3 shadow-2xl w-40 rounded-2xl">
      <span>{icon}</span>
      <span className="font-bold">{title}</span>
    </div>
  );
};

export default WhyUsCard;
