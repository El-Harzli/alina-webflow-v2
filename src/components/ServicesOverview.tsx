import { Home, Key, Building2 } from "lucide-react";

function ServicesOverview() {
  const services = [
    {
      icon: Home,
      title: "Property Sales",
      description: "Premium residential and commercial properties for sale in the most sought-after locations in Tangier.",
      gradient: "from-accent-500 to-accent-600"
    },
    {
      icon: Key,
      title: "Luxury Rentals",
      description: "Curated short-term and long-term rentals with personalized service and 24/7 support.",
      gradient: "from-gold-500 to-gold-600"
    },
    {
      icon: Building2,
      title: "Property Management",
      description: "Full-service property management including maintenance, tenant placement, and investment optimization.",
      gradient: "from-accent-500 to-gold-500"
    }
  ];

  return (
    <section className="py-16 px-6 bg-white">
      {/* Section Header */}
      <div className="text-center mb-12">
        <p className="uppercase text-[11px] font-semibold text-accent-500 tracking-[0.2em] mb-2">
          Our Services
        </p>
        <h2 className="font-manrope text-[28px] font-bold text-main leading-tight">
          What We Offer
        </h2>
        <p className="text-[14px] text-secondary mt-3 max-w-[85%] mx-auto">
          Comprehensive real estate solutions tailored to your needs
        </p>
      </div>

      {/* Services Cards - Stacked */}
      <div className="space-y-6 max-w-md mx-auto">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-gold-400/20 p-6 hover:shadow-[0_8px_30px_rgba(109,33,60,0.15)] transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon with gradient background */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="w-7 h-7 text-white" strokeWidth={2} />
              </div>

              {/* Title */}
              <h3 className="font-manrope text-[20px] font-bold text-main mb-2">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-[14px] text-secondary leading-relaxed">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ServicesOverview;
