import { IoLocationOutline, IoBedOutline, IoResizeOutline, IoHeartOutline } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";

const properties = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    title: "Villa Méditerranée",
    location: "Cap Spartel",
    price: "€850,000",
    beds: 4,
    sqm: 320,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    title: "Penthouse Royal",
    location: "City Center",
    price: "€650,000",
    beds: 3,
    sqm: 240,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    title: "Maison du Port",
    location: "Marina Bay",
    price: "€1,200,000",
    beds: 5,
    sqm: 450,
  }
];

function FeaturedPropertiesOption2() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % properties.length);
  }, []);

  const handleDragEnd = useCallback((event: any, info: any) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold) {
      handleNext();
    } else if (info.offset.x > swipeThreshold && currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [handleNext, currentIndex]);

  const currentProperty = properties[currentIndex];

  return (
    <section className="relative bg-primary-500 py-20 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-accent-500 rounded-full blur-[64px]"></div>
      </div>

      <div className="wrapper relative z-10">
        {/* Header */}
        <div className="mb-10">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-2">
            Premium Selection
          </p>
          <h2 className="font-manrope text-[32px] font-semibold tracking-tight leading-[1.15] text-main">
            Featured<br />Properties
          </h2>
        </div>

        {/* Property Card Carousel */}
        <div className="relative h-[520px] mb-6">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentProperty.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
              transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={handleDragEnd}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              <div className="relative h-full bg-white/95 rounded-[28px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.08)] border border-gold-400/40">
                {/* Image */}
                <div className="relative h-[300px]">
                  <img 
                    src={currentProperty.image} 
                    alt={currentProperty.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30"></div>
                  
                  {/* Favorite Button */}
                  <button className="absolute top-4 right-4 w-11 h-11 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform">
                    <IoHeartOutline className="w-5 h-5 text-accent-500" />
                  </button>

                  {/* Price Tag */}
                  <div className="absolute bottom-4 left-4">
                    <div className="px-5 py-2.5 bg-white/95 backdrop-blur-sm rounded-full border border-gold-400/40">
                      <p className="font-manrope text-[20px] font-bold text-accent-500">
                        {currentProperty.price}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-7">
                  <h3 className="font-manrope text-[26px] font-semibold text-main mb-3 leading-[1.2]">
                    {currentProperty.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-6">
                    <IoLocationOutline className="w-4 h-4 text-gold-600" />
                    <p className="text-[14px] text-secondary font-medium">{currentProperty.location}, Tangier</p>
                  </div>

                  <div className="flex items-center gap-6 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center">
                        <IoBedOutline className="w-5 h-5 text-accent-500" />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-main">{currentProperty.beds}</p>
                        <p className="text-[11px] text-secondary">Bedrooms</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-gold-500/20 flex items-center justify-center">
                        <IoResizeOutline className="w-5 h-5 text-gold-600" />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-main">{currentProperty.sqm}</p>
                        <p className="text-[11px] text-secondary">Sqm</p>
                      </div>
                    </div>
                  </div>

                  <button className="w-full py-3.5 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-[18px] font-semibold text-[15px] hover:shadow-[0_8px_24px_rgba(109,33,60,0.2)] active:scale-[0.98] transition-all duration-200">
                    Schedule Viewing
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        <div className="flex items-center justify-center gap-2.5">
          {properties.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-8 bg-gradient-to-r from-accent-500 to-accent-600"
                  : "w-2 bg-accent-500/25 hover:bg-accent-500/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedPropertiesOption2;
