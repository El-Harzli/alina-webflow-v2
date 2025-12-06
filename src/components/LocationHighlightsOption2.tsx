import { motion } from "framer-motion";

const areas = [
  { name: "Cap Spartel", prop: "45" },
  { name: "City Center", prop: "62" },
  { name: "Marina Bay", prop: "38" }
];

function LocationHighlightsOption2() {
  return (
    <section className="bg-primary-500 py-20">
      <div className="wrapper">
        <div className="mb-10">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-2">
            Locations
          </p>
          <h2 className="font-manrope text-[32px] font-semibold text-main leading-[1.15]">
            Where We Operate
          </h2>
        </div>

        <div className="space-y-4">
          {areas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/95 rounded-[20px] p-6 border border-gold-400/30 flex items-center justify-between"
            >
              <div>
                <h3 className="font-manrope text-[20px] font-semibold text-main">
                  {area.name}
                </h3>
                <p className="text-[12px] text-secondary mt-0.5">Tangier, Morocco</p>
              </div>
              <div className="text-right">
                <p className="font-manrope text-[24px] font-bold text-accent-500">{area.prop}</p>
                <p className="text-[11px] text-secondary">Properties</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LocationHighlightsOption2;
