#!/bin/bash

# LocationHighlightsOption1
cat > /app/src/components/LocationHighlightsOption1.tsx << 'EOF'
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
EOF

# LocationHighlightsOption2
cat > /app/src/components/LocationHighlightsOption2.tsx << 'EOF'
import { motion } from "framer-motion";

const areas = [
  { name: "Cap Spartel", prop: "45" },
  { name: "City Center", prop: "62" },
  { name: "Marina Bay", prop: "38" }
];

function LocationHighlightsOption2() {
  return (
    <section className="bg-primary-500 py-20">
      <div className="wrapper">
        <div className="mb-10">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-2">
            Locations
          </p>
          <h2 className="font-manrope text-[32px] font-semibold text-main leading-[1.15]">
            Where We Operate
          </h2>
        </div>

        <div className="space-y-4">
          {areas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/95 rounded-[20px] p-6 border border-gold-400/30 flex items-center justify-between"
            >
              <div>
                <h3 className="font-manrope text-[20px] font-semibold text-main">
                  {area.name}
                </h3>
                <p className="text-[12px] text-secondary mt-0.5">Tangier, Morocco</p>
              </div>
              <div className="text-right">
                <p className="font-manrope text-[24px] font-bold text-accent-500">{area.prop}</p>
                <p className="text-[11px] text-secondary">Properties</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LocationHighlightsOption2;
EOF

# LocationHighlightsOption3
cat > /app/src/components/LocationHighlightsOption3.tsx << 'EOF'
const zones = ["Cap Spartel", "Marina Bay", "Malabata", "City Center"];

function LocationHighlightsOption3() {
  return (
    <section className="bg-primary-600 py-20">
      <div className="wrapper">
        <div className="w-12 h-[2px] bg-accent-500 mb-6"></div>
        <h2 className="font-manrope text-[34px] font-semibold text-main mb-10">
          Our Locations
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {zones.map((zone, index) => (
            <div key={index} className="bg-white/95 rounded-[16px] p-5 border border-gold-400/30 text-center">
              <div className="w-10 h-10 bg-accent-500/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                <div className="w-3 h-3 bg-accent-500 rounded-full"></div>
              </div>
              <p className="font-manrope font-semibold text-main text-[14px]">{zone}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LocationHighlightsOption3;
EOF

# StatsAchievementsOption1
cat > /app/src/components/StatsAchievementsOption1.tsx << 'EOF'
import { motion } from "framer-motion";

const stats = [
  { value: "300+", label: "Happy Clients" },
  { value: "€150M+", label: "Properties Sold" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Satisfaction Rate" }
];

function StatsAchievementsOption1() {
  return (
    <section className="bg-gradient-to-b from-primary-500 to-primary-600 py-20">
      <div className="wrapper">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-accent-500"></div>
            <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em]">
              Our Impact
            </p>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-accent-500"></div>
          </div>
          <h2 className="font-manrope text-[32px] font-semibold tracking-tight leading-[1.2] text-main">
            By The Numbers
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/95 rounded-[20px] p-6 border border-gold-400/30 text-center shadow-[0_4px_14px_rgba(0,0,0,0.05)]"
            >
              <p className="font-manrope text-[32px] font-bold text-accent-500 mb-2">
                {stat.value}
              </p>
              <p className="text-[12px] text-secondary font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsAchievementsOption1;
EOF

# StatsAchievementsOption2
cat > /app/src/components/StatsAchievementsOption2.tsx << 'EOF'
const metrics = [
  { num: "300+", text: "Clients" },
  { num: "15+", text: "Years" },
  { num: "€150M", text: "Sold" }
];

function StatsAchievementsOption2() {
  return (
    <section className="bg-primary-500 py-20">
      <div className="wrapper">
        <div className="mb-10">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-2">
            Achievements
          </p>
          <h2 className="font-manrope text-[32px] font-semibold text-main leading-[1.15]">
            Our Track Record
          </h2>
        </div>

        <div className="space-y-4">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-white/95 rounded-[20px] p-6 border border-gold-400/30 flex items-center justify-between">
              <p className="font-manrope text-[28px] font-bold text-accent-500">
                {metric.num}
              </p>
              <p className="text-[15px] font-medium text-main">{metric.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsAchievementsOption2;
EOF

# StatsAchievementsOption3
cat > /app/src/components/StatsAchievementsOption3.tsx << 'EOF'
const data = [
  { value: "300+", label: "Clients" },
  { value: "15 Yrs", label: "Experience" }
];

function StatsAchievementsOption3() {
  return (
    <section className="bg-primary-600 py-20">
      <div className="wrapper">
        <div className="w-12 h-[2px] bg-accent-500 mb-6"></div>
        <h2 className="font-manrope text-[34px] font-semibold text-main mb-10">
          Our Success
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {data.map((item, index) => (
            <div key={index} className="bg-white/95 rounded-[18px] p-6 border border-gold-400/30 text-center">
              <p className="font-manrope text-[30px] font-bold text-accent-500">{item.value}</p>
              <p className="text-[12px] text-secondary mt-2">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsAchievementsOption3;
EOF

echo "Step 2 complete"
