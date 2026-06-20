import { CircuitBoard } from 'lucide-react';
import { learningOutcomes } from '../data/workshop';

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="bg-midnight/[0.03] py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          What your child will learn
        </h2>
        <p className="mt-2 max-w-xl text-sm text-slate sm:text-base">
          By the end of the 4 weeks, every student will be able to:
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {learningOutcomes.map((point, i) => (
            <li
              key={i}
              className="flex gap-3 rounded-xl border border-line bg-white p-4"
            >
              <CircuitBoard className="mt-0.5 h-5 w-5 flex-shrink-0 text-cyan" strokeWidth={2} />
              <span className="text-sm leading-relaxed text-ink/80 sm:text-[15px]">
                {point}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
