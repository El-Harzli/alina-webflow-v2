#!/bin/bash

# FAQOption1
cat > /app/src/components/FAQOption1.tsx << 'EOF'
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
EOF

# FAQOption2
cat > /app/src/components/FAQOption2.tsx << 'EOF'
import { useState } from "react";

const questions = [
  { q: "What services do you offer?", a: "Sales, rentals, and property management." },
  { q: "Do you work with international clients?", a: "Yes, we assist clients worldwide." },
  { q: "What are your fees?", a: "Transparent, competitive rates based on services." }
];

function FAQOption2() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="bg-primary-500 py-20">
      <div className="wrapper">
        <div className="mb-10">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-2">
            FAQ
          </p>
          <h2 className="font-manrope text-[32px] font-semibold text-main leading-[1.15]">
            Your Questions<br />Answered
          </h2>
        </div>

        <div className="space-y-3">
          {questions.map((item, index) => (
            <div key={index} className="bg-white/95 rounded-[18px] border border-gold-400/30 overflow-hidden">
              <button
                onClick={() => setActive(active === index ? null : index)}
                className="w-full p-5 text-left"
              >
                <p className="font-manrope font-semibold text-main text-[15px]">
                  {item.q}
                </p>
              </button>
              {active === index && (
                <div className="px-5 pb-5">
                  <p className="text-[13px] text-secondary">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQOption2;
EOF

# FAQOption3
cat > /app/src/components/FAQOption3.tsx << 'EOF'
const items = [
  "What areas do you cover?",
  "Do you offer financing help?",
  "Can I rent before buying?"
];

function FAQOption3() {
  return (
    <section className="bg-primary-600 py-20">
      <div className="wrapper">
        <div className="w-12 h-[2px] bg-accent-500 mb-6"></div>
        <h2 className="font-manrope text-[34px] font-semibold text-main mb-10">
          Frequently Asked
        </h2>

        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="bg-white/95 rounded-[16px] px-5 py-4 border border-gold-400/30">
              <p className="text-[14px] font-medium text-main">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQOption3;
EOF

# FinalCTAOption1
cat > /app/src/components/FinalCTAOption1.tsx << 'EOF'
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
EOF

# FinalCTAOption2
cat > /app/src/components/FinalCTAOption2.tsx << 'EOF'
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
EOF

# FinalCTAOption3
cat > /app/src/components/FinalCTAOption3.tsx << 'EOF'
function FinalCTAOption3() {
  return (
    <section className="bg-primary-600 py-20">
      <div className="wrapper">
        <div className="bg-white/95 rounded-[24px] p-8 border border-gold-400/30 text-center">
          <div className="w-12 h-[2px] bg-accent-500 mx-auto mb-6"></div>
          <h2 className="font-manrope text-[32px] font-semibold text-main mb-3">
            Let's Talk
          </h2>
          <p className="text-[14px] text-secondary mb-6">
            Reach out to discuss your needs
          </p>
          
          <button className="w-full py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-[16px] font-semibold text-[15px] hover:shadow-lg active:scale-[0.98] transition-all">
            Contact Us Today
          </button>
        </div>
      </div>
    </section>
  );
}

export default FinalCTAOption3;
EOF

# Footer
cat > /app/src/components/Footer.tsx << 'EOF'
import { IoLogoInstagram, IoLogoFacebook, IoLogoLinkedin, IoMailOutline, IoCallOutline, IoLocationOutline } from "react-icons/io5";

function Footer() {
  return (
    <footer className="bg-accent-600 text-white py-16">
      <div className="wrapper">
        {/* Brand */}
        <div className="text-center mb-10">
          <h3 className="font-manrope text-[28px] font-bold mb-2">
            Tangier Estates
          </h3>
          <p className="text-[13px] text-white/80">
            Premium Real Estate in Tangier
          </p>
        </div>

        {/* Contact Info */}
        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-3 justify-center">
            <IoLocationOutline className="w-5 h-5 text-gold-400" />
            <p className="text-[14px] text-white/90">Tangier, Morocco</p>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <IoCallOutline className="w-5 h-5 text-gold-400" />
            <p className="text-[14px] text-white/90">+212 123 456 789</p>
          </div>
          <div className="flex items-center gap-3 justify-center">
            <IoMailOutline className="w-5 h-5 text-gold-400" />
            <p className="text-[14px] text-white/90">info@tangierestates.com</p>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
            <IoLogoInstagram className="w-6 h-6" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
            <IoLogoFacebook className="w-6 h-6" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
            <IoLogoLinkedin className="w-6 h-6" />
          </button>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-4 mb-10 text-center">
          <a href="#" className="text-[13px] text-white/80 hover:text-white">Properties</a>
          <a href="#" className="text-[13px] text-white/80 hover:text-white">About Us</a>
          <a href="#" className="text-[13px] text-white/80 hover:text-white">Services</a>
          <a href="#" className="text-[13px] text-white/80 hover:text-white">Contact</a>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-white/20 mb-6"></div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-[12px] text-white/70">
            © 2025 Tangier Estates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
EOF

echo "All components generated successfully!"
