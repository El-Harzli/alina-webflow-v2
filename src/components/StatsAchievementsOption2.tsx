const metrics = [
  { num: "300+", text: "Clients" },
  { num: "15+", text: "Years" },
  { num: "€150M", text: "Sold" }
];

function StatsAchievementsOption2() {
  return (
    <section className="bg-primary-500 py-20">
      <div className="wrapper">
        <div className="mb-10">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-2">
            Achievements
          </p>
          <h2 className="font-manrope text-[32px] font-semibold text-main leading-[1.15]">
            Our Track Record
          </h2>
        </div>

        <div className="space-y-4">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-white/95 rounded-[20px] p-6 border border-gold-400/30 flex items-center justify-between">
              <p className="font-manrope text-[28px] font-bold text-accent-500">
                {metric.num}
              </p>
              <p className="text-[15px] font-medium text-main">{metric.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsAchievementsOption2;
