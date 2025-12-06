import { IoArrowForwardOutline } from "react-icons/io5";
import { motion } from "framer-motion";

function FinalCTAOption1() {
  return (
    <section className="bg-gradient-to-br from-accent-500 to-accent-600 py-20">
      <div className="wrapper text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="uppercase text-[11px] font-medium text-white/80 tracking-[0.22em] mb-4">
            Ready to Start?
          </p>
          <h2 className="font-manrope text-[34px] font-semibold tracking-tight leading-[1.2] text-white mb-4">
            Find Your Dream<br />Home Today
          </h2>
          <p className="text-[14px] text-white/90 max-w-[300px] mx-auto mb-8 leading-[1.7]">
            Let us help you discover the perfect property in Tangier
          </p>

          <div className="space-y-3">
            <button className="w-full py-4 bg-white text-accent-500 rounded-[18px] font-semibold text-[15px] hover:bg-white/95 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
              Browse Properties
              <IoArrowForwardOutline className="w-5 h-5" />
            </button>
            
            <button className="w-full py-4 border-2 border-white/40 text-white rounded-[18px] font-semibold text-[15px] hover:bg-white/10 active:scale-[0.98] transition-all">
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default FinalCTAOption1;
