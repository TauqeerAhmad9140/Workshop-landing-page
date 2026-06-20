import { useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '../data/workshop';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
        Frequently asked questions
      </h2>

      <div className="mt-8 divide-y divide-line border-y border-line">
        {faqs.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={item.question}>
              <button
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-display text-base font-semibold text-ink sm:text-lg">
                  {item.question}
                </span>
                <Plus
                  className={`h-5 w-5 flex-shrink-0 text-cyan transition-transform duration-200 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                  strokeWidth={2}
                />
              </button>
              <div
                className={`overflow-hidden transition-[max-height] duration-300 ${
                  isOpen ? 'max-h-40' : 'max-h-0'
                }`}
              >
                <p className="pb-5 text-sm leading-relaxed text-slate sm:text-[15px]">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
