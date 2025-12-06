import { motion } from "framer-motion";

function FinalCTAOption2() {
  return (
    <section className="bg-primary-500 py-20">
      <div className="wrapper">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-[28px] p-8 text-center shadow-[0_8px_24px_rgba(109,33,60,0.2)]"
        >
          <h2 className="font-manrope text-[30px] font-semibold text-white mb-3 leading-[1.2]">
            Start Your Journey
          </h2>
          <p className="text-[14px] text-white/90 mb-6">
            Discover luxury real estate in Tangier
          </p>
          
          <button className="w-full py-4 bg-white text-accent-500 rounded-[16px] font-bold text-[15px] hover:bg-white/95 active:scale-[0.98] transition-all">
            Get Started Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default FinalCTAOption2;
