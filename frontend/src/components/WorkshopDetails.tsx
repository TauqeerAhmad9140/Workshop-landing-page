import { Users, Clock, Laptop, IndianRupee, CalendarDays } from 'lucide-react';
import { workshopDetails } from '../data/workshop';
import type { WorkshopDetail } from '../types';

const icons: Record<WorkshopDetail['icon'], React.ElementType> = {
  age: Users,
  duration: Clock,
  mode: Laptop,
  fee: IndianRupee,
  calendar: CalendarDays,
};

export default function WorkshopDetails() {
  return (
    <section id="details" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="mb-10 flex items-baseline justify-between">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          Workshop at a glance
        </h2>
        <span className="hidden font-mono text-xs uppercase tracking-wide text-slate sm:block">
          5 essentials
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {workshopDetails.map((d) => {
          const Icon = icons[d.icon];
          return (
            <div
              key={d.label}
              className="rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Icon className="h-5 w-5 text-cyan" strokeWidth={2} />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wide text-slate">
                {d.label}
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-ink">
                {d.value}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
