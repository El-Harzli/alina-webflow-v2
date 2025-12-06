import { IoChevronDown } from "react-icons/io5";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What areas do you cover in Tangier?",
    a: "We cover all major areas including Cap Spartel, Marina Bay, City Center, and Malabata."
  },
  {
    q: "Do you offer property management?",
    a: "Yes, we provide comprehensive property management services for owners and investors."
  },
  {
    q: "How long does the buying process take?",
    a: "Typically 4-8 weeks from offer acceptance to completion, depending on various factors."
  }
];

function FAQOption1() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-gradient-to-b from-primary-600 to-primary-500 py-20">
      <div className="wrapper">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-500"></div>
            <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em]">
              FAQ
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-500"></div>
          </div>
          <h2 className="font-manrope text-[32px] font-semibold tracking-tight leading-[1.2] text-main">
            Common Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white/95 rounded-[20px] border border-gold-400/30 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <h3 className="font-manrope text-[16px] font-semibold text-main pr-4">
                  {faq.q}
                </h3>
                <IoChevronDown
                  className={`w-5 h-5 text-accent-500 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <p className="text-[14px] text-secondary leading-[1.7]">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQOption1;
