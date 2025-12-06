const data = [
  { value: "300+", label: "Clients" },
  { value: "15 Yrs", label: "Experience" }
];

function StatsAchievementsOption3() {
  return (
    <section className="bg-primary-600 py-20">
      <div className="wrapper">
        <div className="w-12 h-[2px] bg-accent-500 mb-6"></div>
        <h2 className="font-manrope text-[34px] font-semibold text-main mb-10">
          Our Success
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {data.map((item, index) => (
            <div key={index} className="bg-white/95 rounded-[18px] p-6 border border-gold-400/30 text-center">
              <p className="font-manrope text-[30px] font-bold text-accent-500">{item.value}</p>
              <p className="text-[12px] text-secondary mt-2">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsAchievementsOption3;
