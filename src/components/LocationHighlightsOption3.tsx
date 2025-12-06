const zones = ["Cap Spartel", "Marina Bay", "Malabata", "City Center"];

function LocationHighlightsOption3() {
  return (
    <section className="bg-primary-600 py-20">
      <div className="wrapper">
        <div className="w-12 h-[2px] bg-accent-500 mb-6"></div>
        <h2 className="font-manrope text-[34px] font-semibold text-main mb-10">
          Our Locations
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {zones.map((zone, index) => (
            <div key={index} className="bg-white/95 rounded-[16px] p-5 border border-gold-400/30 text-center">
              <div className="w-10 h-10 bg-accent-500/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                <div className="w-3 h-3 bg-accent-500 rounded-full"></div>
              </div>
              <p className="font-manrope font-semibold text-main text-[14px]">{zone}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LocationHighlightsOption3;
