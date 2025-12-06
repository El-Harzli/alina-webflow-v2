const steps = ["Browse Listings", "Book Viewing", "Make Offer", "Move In"];

function HowItWorksOption3() {
  return (
    <section className="bg-primary-600 py-20">
      <div className="wrapper">
        <div className="w-12 h-[2px] bg-accent-500 mb-6"></div>
        <h2 className="font-manrope text-[34px] font-semibold text-main mb-10">
          Simple Steps
        </h2>

        <div className="space-y-3">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent-500 flex items-center justify-center text-white font-bold text-[15px] flex-shrink-0">
                {index + 1}
              </div>
              <div className="flex-1 bg-white/95 rounded-[16px] px-5 py-4 border border-gold-400/30">
                <p className="font-manrope font-semibold text-main text-[16px]">{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksOption3;
