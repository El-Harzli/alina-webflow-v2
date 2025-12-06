import { useState } from "react";

const questions = [
  { q: "What services do you offer?", a: "Sales, rentals, and property management." },
  { q: "Do you work with international clients?", a: "Yes, we assist clients worldwide." },
  { q: "What are your fees?", a: "Transparent, competitive rates based on services." }
];

function FAQOption2() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="bg-primary-500 py-20">
      <div className="wrapper">
        <div className="mb-10">
          <p className="uppercase text-[11px] font-medium text-accent-500 tracking-[0.22em] mb-2">
            FAQ
          </p>
          <h2 className="font-manrope text-[32px] font-semibold text-main leading-[1.15]">
            Your Questions<br />Answered
          </h2>
        </div>

        <div className="space-y-3">
          {questions.map((item, index) => (
            <div key={index} className="bg-white/95 rounded-[18px] border border-gold-400/30 overflow-hidden">
              <button
                onClick={() => setActive(active === index ? null : index)}
                className="w-full p-5 text-left"
              >
                <p className="font-manrope font-semibold text-main text-[15px]">
                  {item.q}
                </p>
              </button>
              {active === index && (
                <div className="px-5 pb-5">
                  <p className="text-[13px] text-secondary">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQOption2;
