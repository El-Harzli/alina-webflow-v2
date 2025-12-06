const items = [
  "What areas do you cover?",
  "Do you offer financing help?",
  "Can I rent before buying?"
];

function FAQOption3() {
  return (
    <section className="bg-primary-600 py-20">
      <div className="wrapper">
        <div className="w-12 h-[2px] bg-accent-500 mb-6"></div>
        <h2 className="font-manrope text-[34px] font-semibold text-main mb-10">
          Frequently Asked
        </h2>

        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="bg-white/95 rounded-[16px] px-5 py-4 border border-gold-400/30">
              <p className="text-[14px] font-medium text-main">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQOption3;
