import { IoShieldCheckmarkOutline, IoSparklesOutline, IoHeartOutline, IoPeopleOutline } from "react-icons/io5";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: IoShieldCheckmarkOutline,
    title: "15+ Years Experience",
    description: "Deep market knowledge and proven track record in Tangier real estate"
  },
  {
    icon: IoSparklesOutline,
    title: "Curated Listings",
    description: "Handpicked luxury properties that meet our highest standards"
  },
  {
    icon: IoHeartOutline,
    title: "Client-First Approach",
    description: "Your goals and satisfaction are our top priority"
  },
  {
    icon: IoPeopleOutline,
    title: "Expert Team",
    description: "Multilingual professionals dedicated to your success"
  }
];

function WhyChooseUsOption1() {
  return (
    <section className="relative bg-gradient-to-b from-primary-600 to-primary-500 py-20">
      <div className="wrapper">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-500"></div>
            <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em]">
              Why Choose Us
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-500"></div>
          </div>
          <h2 className="font-manrope text-[32px] font-semibold tracking-tight leading-[1.2] text-main">
            Your Trusted Partner
          </h2>
        </div>

        <div className="space-y-5">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/95 rounded-[22px] p-6 border border-gold-400/30 shadow-[0_4px_14px_rgba(0,0,0,0.05)]"
            >
              <div className="w-14 h-14 rounded-[18px] bg-gradient-to-br from-accent-500/10 to-accent-500/5 border border-accent-500/30 flex items-center justify-center mb-4">
                <reason.icon className="w-7 h-7 text-accent-500" />
              </div>
              <h3 className="font-manrope text-[20px] font-semibold text-main mb-2">
                {reason.title}
              </h3>
              <p className="text-[14px] text-secondary leading-[1.7]">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsOption1;
