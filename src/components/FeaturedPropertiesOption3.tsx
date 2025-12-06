import { IoLocationOutline, IoBedOutline, IoResizeOutline, IoArrowForwardOutline } from "react-icons/io5";
import { motion } from "framer-motion";

const properties = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    title: "Villa Méditerranée",
    location: "Cap Spartel",
    price: "€850,000",
    beds: 4,
    sqm: 320,
    type: "Villa"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    title: "Penthouse Royal",
    location: "City Center",
    price: "€650,000",
    beds: 3,
    sqm: 240,
    type: "Penthouse"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    title: "Maison du Port",
    location: "Marina Bay",
    price: "€1,200,000",
    beds: 5,
    sqm: 450,
    type: "House"
  }
];

function FeaturedPropertiesOption3() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-primary-600 py-20 overflow-hidden">
      {/* Abstract decorative elements */}
      <div className="absolute top-10 right-0 w-32 h-32 opacity-[0.03]">
        <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-accent-500 rounded-tr-3xl"></div>
      </div>

      <div className="wrapper relative z-10">
        {/* Minimalist Header */}
        <div className="mb-12">
          <div className="w-12 h-[2px] bg-accent-500 mb-4"></div>
          <h2 className="font-manrope text-[34px] font-semibold tracking-tight leading-[1.15] text-main mb-2">
            Featured<br />Properties
          </h2>
          <p className="text-[13px] text-secondary mt-3">
            Curated luxury homes in Tangier
          </p>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="relative -mx-5 px-5 overflow-x-auto pb-4 hide-scrollbar">
          <div className="flex gap-4 w-max">
            {properties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="w-[280px] bg-white/95 rounded-[24px] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-gold-400/30 flex-shrink-0"
              >
                {/* Image with overlay */}
                <div className="relative h-[200px] overflow-hidden">
                  <img 
                    src={property.image} 
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>
                  
                  {/* Type Badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full">
                    <p className="text-[10px] uppercase tracking-[0.15em] font-medium text-accent-500">
                      {property.type}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-3 left-3">
                    <p className="font-manrope text-[20px] font-bold text-white drop-shadow-lg">
                      {property.price}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-manrope text-[20px] font-semibold text-main mb-2 leading-[1.2]">
                    {property.title}
                  </h3>
                  
                  <div className="flex items-center gap-1.5 mb-4">
                    <IoLocationOutline className="w-3.5 h-3.5 text-gold-600" />
                    <p className="text-[12px] text-secondary">{property.location}</p>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-gold-400/20">
                    <div className="flex items-center gap-1.5">
                      <IoBedOutline className="w-4 h-4 text-accent-500" />
                      <span className="text-[12px] text-main font-medium">{property.beds} Beds</span>
                    </div>
                    <div className="h-4 w-[1px] bg-gold-400/30"></div>
                    <div className="flex items-center gap-1.5">
                      <IoResizeOutline className="w-4 h-4 text-accent-500" />
                      <span className="text-[12px] text-main font-medium">{property.sqm} m²</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <button className="w-full flex items-center justify-between text-accent-500 font-medium text-[13px] hover:text-accent-600 transition-colors group">
                    <span>View Property</span>
                    <IoArrowForwardOutline className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-500"></div>
          <div className="w-6 h-1 rounded-full bg-accent-500/30"></div>
          <div className="text-[11px] text-secondary">Swipe to explore</div>
        </div>
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}

export default FeaturedPropertiesOption3;
