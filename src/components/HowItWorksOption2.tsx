import { motion } from "framer-motion";

const steps = [
  { num: "1", title: "Search", desc: "Find your dream property" },
  { num: "2", title: "Visit", desc: "Schedule a viewing" },
  { num: "3", title: "Settle", desc: "Complete the deal" }
];

function HowItWorksOption2() {
  return (
    <section className="bg-primary-500 py-20">
      <div className="wrapper">
        <div className="mb-10">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-2">
            Process
          </p>
          <h2 className="font-manrope text-[32px] font-semibold text-main leading-[1.15]">
            How It Works
          </h2>
        </div>

        <div className="space-y-5">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/95 rounded-[20px] p-6 border border-gold-400/30"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white font-manrope text-[20px] font-bold shadow-lg">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-manrope text-[20px] font-semibold text-main">
                    {step.title}
                  </h3>
                  <p className="text-[13px] text-secondary">{step.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksOption2;
