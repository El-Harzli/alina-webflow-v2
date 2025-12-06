import { IoLocationOutline } from "react-icons/io5";
import { motion } from "framer-motion";

const locations = [
  {
    name: "Cap Spartel",
    description: "Stunning coastal views and luxury villas",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80"
  },
  {
    name: "City Center",
    description: "Modern living in the heart of Tangier",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&q=80"
  },
  {
    name: "Marina Bay",
    description: "Waterfront properties with yacht access",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80"
  }
];

function LocationHighlightsOption1() {
  return (
    <section className="bg-gradient-to-b from-primary-600 to-primary-500 py-20">
      <div className="wrapper">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-500"></div>
            <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em]">
              Prime Locations
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-500"></div>
          </div>
          <h2 className="font-manrope text-[32px] font-semibold tracking-tight leading-[1.2] text-main">
            Explore Tangier
          </h2>
        </div>

        <div className="space-y-5">
          {locations.map((location, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative h-[200px] rounded-[24px] overflow-hidden shadow-[0_6px_20px_rgba(0,0,0,0.1)]"
            >
              <img src={location.image} alt={location.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <IoLocationOutline className="w-5 h-5 text-gold-400" />
                  <h3 className="font-manrope text-[22px] font-semibold text-white">
                    {location.name}
                  </h3>
                </div>
                <p className="text-[13px] text-white/90">
                  {location.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LocationHighlightsOption1;
