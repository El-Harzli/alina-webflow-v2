import { IoStarSharp } from "react-icons/io5";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Property Investor",
    content: "Exceptional service from start to finish. They found us the perfect villa in Cap Spartel within our budget and timeline.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=1"
  },
  {
    id: 2,
    name: "Mohamed Alami",
    role: "First-Time Buyer",
    content: "Professional, knowledgeable, and truly caring. Made our dream of owning a home in Tangier a reality.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Expat Resident",
    content: "Their property management service is outstanding. I can travel worry-free knowing my investment is in good hands.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=5"
  }
];

function TrustProofOption1() {
  return (
    <section className="relative bg-primary-600 py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.015]">
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-gold-500 rounded-full blur-[56px]"></div>
      </div>

      <div className="wrapper relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-500"></div>
            <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em]">
              Client Stories
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-500"></div>
          </div>
          <h2 className="font-manrope text-[32px] font-semibold tracking-tight leading-[1.2] text-main mb-2">
            Trusted by Many
          </h2>
          <p className="text-[13px] text-secondary max-w-[280px] mx-auto">
            Real experiences from our valued clients
          </p>
        </div>

        {/* Testimonials */}
        <div className="space-y-5">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white/95 rounded-[22px] p-6 shadow-[0_4px_16px_rgba(0,0,0,0.05)] border border-gold-400/30"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <IoStarSharp key={i} className="w-4 h-4 text-gold-500" />
                ))}
              </div>

              {/* Content */}
              <p className="text-[14px] text-main leading-[1.7] mb-5">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-gold-400/40"
                />
                <div>
                  <p className="font-manrope text-[15px] font-semibold text-main">
                    {testimonial.name}
                  </p>
                  <p className="text-[12px] text-secondary">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-12 pt-8 border-t border-gold-400/20">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-manrope text-[28px] font-bold text-accent-500">300+</p>
              <p className="text-[11px] text-secondary mt-1">Happy Clients</p>
            </div>
            <div>
              <p className="font-manrope text-[28px] font-bold text-accent-500">4.9</p>
              <p className="text-[11px] text-secondary mt-1">Average Rating</p>
            </div>
            <div>
              <p className="font-manrope text-[28px] font-bold text-accent-500">15+</p>
              <p className="text-[11px] text-secondary mt-1">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustProofOption1;
