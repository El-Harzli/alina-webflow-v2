import { motion } from "framer-motion";

const points = ["15+ Years Expertise", "300+ Happy Clients", "Premium Listings Only", "24/7 Support"];

function WhyChooseUsOption3() {
  return (
    <section className="bg-primary-500 py-20">
      <div className="wrapper">
        <div className="w-12 h-[2px] bg-accent-500 mb-6"></div>
        <h2 className="font-manrope text-[34px] font-semibold text-main mb-10">
          Why Choose Us
        </h2>
        
        <div className="grid grid-cols-2 gap-4">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/95 rounded-[18px] p-5 border border-gold-400/30 text-center"
            >
              <div className="w-8 h-8 bg-accent-500/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                <div className="w-3 h-3 bg-accent-500 rounded-full"></div>
              </div>
              <p className="text-[13px] font-semibold text-main leading-[1.4]">{point}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsOption3;
