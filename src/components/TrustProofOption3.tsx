import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { motion } from "framer-motion";

const reviews = [
  { name: "Sarah M.", rating: "5.0", text: "Outstanding service" },
  { name: "Mohamed A.", rating: "5.0", text: "Highly professional" },
  { name: "Elena R.", rating: "5.0", text: "Exceeded expectations" }
];

function TrustProofOption3() {
  return (
    <section className="relative bg-primary-500 py-20">
      <div className="wrapper">
        <div className="w-12 h-[2px] bg-accent-500 mb-6"></div>
        <h2 className="font-manrope text-[34px] font-semibold text-main mb-12">
          Client Reviews
        </h2>

        <div className="space-y-4">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/95 rounded-[20px] p-6 border border-gold-400/30"
            >
              <IoChatbubbleEllipsesOutline className="w-8 h-8 text-accent-500/20 mb-3" />
              <p className="text-[15px] text-main mb-4 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center justify-between">
                <p className="font-manrope font-semibold text-main">{review.name}</p>
                <div className="px-3 py-1 bg-accent-500/10 rounded-full">
                  <p className="text-[13px] font-bold text-accent-500">{review.rating}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustProofOption3;
