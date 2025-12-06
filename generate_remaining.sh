#!/bin/bash

# WhyChooseUsOption3
cat > /app/src/components/WhyChooseUsOption3.tsx << 'EOF'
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
EOF

# HowItWorksOption1
cat > /app/src/components/HowItWorksOption1.tsx << 'EOF'
import { IoSearchOutline, IoCalendarOutline, IoKeyOutline } from "react-icons/io5";
import { motion } from "framer-motion";

const steps = [
  {
    icon: IoSearchOutline,
    number: "01",
    title: "Find Your Property",
    description: "Browse our curated collection of luxury homes"
  },
  {
    icon: IoCalendarOutline,
    number: "02",
    title: "Schedule Viewing",
    description: "Visit properties that match your criteria"
  },
  {
    icon: IoKeyOutline,
    number: "03",
    title: "Move In",
    description: "Complete the process and receive your keys"
  }
];

function HowItWorksOption1() {
  return (
    <section className="bg-gradient-to-b from-primary-500 to-primary-600 py-20">
      <div className="wrapper">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-500"></div>
            <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em]">
              Simple Process
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-500"></div>
          </div>
          <h2 className="font-manrope text-[32px] font-semibold tracking-tight leading-[1.2] text-main">
            How It Works
          </h2>
        </div>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative"
            >
              <div className="bg-white/95 rounded-[22px] p-6 border border-gold-400/30 shadow-[0_4px_14px_rgba(0,0,0,0.05)]">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-[18px] bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-lg">
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center text-white text-[11px] font-bold">
                      {step.number}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-manrope text-[20px] font-semibold text-main mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[14px] text-secondary leading-[1.7]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
              
              {index < steps.length - 1 && (
                <div className="h-8 w-[2px] bg-gradient-to-b from-accent-500/40 to-transparent ml-8 my-1"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksOption1;
EOF

# HowItWorksOption2
cat > /app/src/components/HowItWorksOption2.tsx << 'EOF'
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
EOF

# HowItWorksOption3
cat > /app/src/components/HowItWorksOption3.tsx << 'EOF'
const steps = ["Browse Listings", "Book Viewing", "Make Offer", "Move In"];

function HowItWorksOption3() {
  return (
    <section className="bg-primary-600 py-20">
      <div className="wrapper">
        <div className="w-12 h-[2px] bg-accent-500 mb-6"></div>
        <h2 className="font-manrope text-[34px] font-semibold text-main mb-10">
          Simple Steps
        </h2>

        <div className="space-y-3">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent-500 flex items-center justify-center text-white font-bold text-[15px] flex-shrink-0">
                {index + 1}
              </div>
              <div className="flex-1 bg-white/95 rounded-[16px] px-5 py-4 border border-gold-400/30">
                <p className="font-manrope font-semibold text-main text-[16px]">{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksOption3;
EOF

echo "Step 1 complete"
