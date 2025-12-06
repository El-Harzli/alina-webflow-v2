import { motion } from "framer-motion";

const stats = [
  { value: "300+", label: "Happy Clients" },
  { value: "€150M+", label: "Properties Sold" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Satisfaction Rate" }
];

function StatsAchievementsOption1() {
  return (
    <section className="bg-gradient-to-b from-primary-500 to-primary-600 py-20">
      <div className="wrapper">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-500"></div>
            <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em]">
              Our Impact
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-500"></div>
          </div>
          <h2 className="font-manrope text-[32px] font-semibold tracking-tight leading-[1.2] text-main">
            By The Numbers
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/95 rounded-[20px] p-6 border border-gold-400/30 text-center shadow-[0_4px_14px_rgba(0,0,0,0.05)]"
            >
              <p className="font-manrope text-[32px] font-bold text-accent-500 mb-2">
                {stat.value}
              </p>
              <p className="text-[12px] text-secondary font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsAchievementsOption1;
