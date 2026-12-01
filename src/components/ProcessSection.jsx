import React from 'react';
import { processSteps } from '../config/businessConfig';
import Reveal from './Reveal';

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="overflow-hidden border-t border-white/5 bg-asphalt-900 bg-blueprint-grid bg-grid py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="blur">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-jcb-400">
              Simple Workflow
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              How Site Booking Works
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 90} direction="zoom" className="h-full">
              <div className="premium-card group h-full rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-block font-display text-4xl font-extrabold text-jcb-400/90 transition-transform duration-300 group-hover:scale-110">
                    {item.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-jcb-400/70 transition-transform duration-300 group-hover:scale-150 group-hover:bg-jcb-400" />
                </div>
                <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
