import { IoTrophyOutline, IoRocketOutline, IoLockClosedOutline } from "react-icons/io5";

const features = [
  {
    icon: IoTrophyOutline,
    title: "Award-Winning",
    description: "Recognized excellence in luxury real estate"
  },
  {
    icon: IoRocketOutline,
    title: "Fast & Efficient",
    description: "Streamlined processes for quick results"
  },
  {
    icon: IoLockClosedOutline,
    title: "Trusted & Secure",
    description: "Complete transparency and security"
  }
];

function WhyChooseUsOption2() {
  return (
    <section className="bg-primary-600 py-20">
      <div className="wrapper">
        <div className="mb-10">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-2">
            The Difference
          </p>
          <h2 className="font-manrope text-[32px] font-semibold leading-[1.15] text-main">
            Why Choose<br />Our Agency
          </h2>
        </div>

        <div className="space-y-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/95 rounded-[20px] p-6 border border-gold-400/30 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-manrope text-[18px] font-semibold text-main mb-1">
                  {feature.title}
                </h3>
                <p className="text-[13px] text-secondary leading-[1.6]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsOption2;
