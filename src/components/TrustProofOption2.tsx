import { IoStarSharp, IoCheckmarkCircle } from "react-icons/io5";
import { motion } from "framer-motion";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Property Investor",
    content: "Exceptional service from start to finish. They found us the perfect villa.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=1"
  },
  {
    id: 2,
    name: "Mohamed Alami",
    role: "First-Time Buyer",
    content: "Professional and caring. Made our dream of owning a home a reality.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=12"
  }
];

function TrustProofOption2() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative bg-gradient-to-b from-primary-500 to-primary-600 py-20">
      <div className="wrapper">
        <div className="mb-10">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-2">
            Testimonials
          </p>
          <h2 className="font-manrope text-[32px] font-semibold tracking-tight leading-[1.15] text-main">
            What Our<br />Clients Say
          </h2>
        </div>

        <div className="relative h-[340px] mb-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0 }}
              animate={{
                opacity: activeIndex === index ? 1 : 0,
                x: activeIndex === index ? 0 : 20
              }}
              transition={{ duration: 0.3 }}
              className={`absolute inset-0 ${
                activeIndex === index ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div className="bg-white/95 rounded-[26px] p-7 h-full shadow-[0_6px_20px_rgba(0,0,0,0.07)] border border-gold-400/30">
                <div className="flex gap-1 mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <IoStarSharp key={i} className="w-5 h-5 text-gold-500" />
                  ))}
                </div>

                <p className="text-[16px] text-main leading-[1.75] mb-6 font-medium">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full border-2 border-gold-500/40"
                  />
                  <div>
                    <p className="font-manrope text-[17px] font-semibold text-main">
                      {testimonial.name}
                    </p>
                    <p className="text-[13px] text-secondary flex items-center gap-1.5 mt-0.5">
                      <IoCheckmarkCircle className="w-3.5 h-3.5 text-accent-500" />
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all ${
                activeIndex === index
                  ? "w-8 bg-accent-500"
                  : "w-2 bg-accent-500/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustProofOption2;
