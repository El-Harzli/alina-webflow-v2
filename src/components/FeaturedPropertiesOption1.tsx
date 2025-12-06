import { IoLocationOutline, IoBedOutline, IoResizeOutline, IoChevronForwardOutline } from "react-icons/io5";
import { motion } from "framer-motion";

const properties = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    title: "Villa Méditerranée",
    location: "Cap Spartel, Tangier",
    price: "€850,000",
    beds: 4,
    sqm: 320,
    featured: true
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    title: "Penthouse Royal",
    location: "City Center, Tangier",
    price: "€650,000",
    beds: 3,
    sqm: 240,
    featured: false
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    title: "Maison du Port",
    location: "Marina Bay, Tangier",
    price: "€1,200,000",
    beds: 5,
    sqm: 450,
    featured: true
  }
];

function FeaturedPropertiesOption1() {
  return (
    <section className="relative bg-gradient-to-b from-primary-500 via-primary-600 to-primary-500 py-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 bg-accent-500 rounded-full blur-[40px]"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-gold-500 rounded-full blur-[48px]"></div>
      </div>

      <div className="wrapper relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-500"></div>
            <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em]">
              Exclusive Listings
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-500"></div>
          </div>
          <h2 className="font-manrope text-[32px] font-semibold tracking-tight leading-[1.2] text-main mb-2">
            Featured Properties
          </h2>
          <p className="text-[13px] text-secondary max-w-[280px] mx-auto">
            Discover our handpicked selection of luxury homes
          </p>
        </div>

        {/* Properties Grid */}
        <div className="space-y-6">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative bg-white/95 rounded-[24px] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-gold-400/30"
            >
              {/* Property Image */}
              <div className="relative h-[240px] overflow-hidden">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                
                {property.featured && (
                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-accent-500 text-white text-[10px] uppercase tracking-[0.15em] font-medium rounded-full">
                    Featured
                  </div>
                )}
                
                <div className="absolute bottom-4 right-4 px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full">
                  <p className="font-manrope text-[18px] font-bold text-accent-500">
                    {property.price}
                  </p>
                </div>
              </div>

              {/* Property Details */}
              <div className="p-6">
                <h3 className="font-manrope text-[22px] font-semibold text-main mb-2">
                  {property.title}
                </h3>
                
                <div className="flex items-center gap-1.5 text-secondary mb-4">
                  <IoLocationOutline className="w-4 h-4 text-accent-500" />
                  <p className="text-[13px]">{property.location}</p>
                </div>

                <div className="flex items-center gap-4 mb-5">
                  <div className="flex items-center gap-1.5">
                    <IoBedOutline className="w-5 h-5 text-gold-600" />
                    <span className="text-[13px] text-secondary font-medium">{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <IoResizeOutline className="w-5 h-5 text-gold-600" />
                    <span className="text-[13px] text-secondary font-medium">{property.sqm} m²</span>
                  </div>
                </div>

                <button className="w-full py-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-2xl font-medium text-[14px] flex items-center justify-center gap-2 hover:shadow-[0_6px_18px_rgba(109,33,60,0.15)] active:scale-[0.98] transition-all duration-200">
                  View Details
                  <IoChevronForwardOutline className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-10 text-center">
          <button className="text-accent-500 font-medium flex items-center gap-2 hover:gap-3 transition-all duration-300 mx-auto group">
            <span className="uppercase tracking-[0.12em] text-[12px]">View All Properties</span>
            <IoChevronForwardOutline className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default FeaturedPropertiesOption1;
