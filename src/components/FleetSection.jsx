import React from 'react';
import { Wrench, Check } from 'lucide-react';
import { fleetData } from '../config/businessConfig';
import Reveal from './Reveal';

export default function FleetSection({ onSelectService }) {
  return (
    <section id="fleet" className="border-t border-white/5 bg-asphalt-950 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-jcb-400">
              Machinery &amp; Support
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
              Well-Maintained Heavy Equipment
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Right machine selection saves fuel, time, and cost on site. We match JCBs, heavy
              excavators, Hywa tippers, and tractor-trolleys to your plot access, excavation depth,
              and shifting volume.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {fleetData.map((machine, idx) => (
            <Reveal key={machine.name} delay={idx * 90} className="h-full">
              <div className="premium-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-lg bg-jcb-400/15 px-3 py-1 text-xs font-semibold text-jcb-400">
                    <Wrench className="h-3.5 w-3.5" />
                    {machine.role}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {machine.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {machine.description}
                  </p>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Ideal For
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {machine.idealFor.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-asphalt-950/70 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-jcb-400/40"
                        >
                          <Check className="h-3.5 w-3.5 text-jcb-400" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href="#booking"
                  onClick={() => onSelectService(machine.name)}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-jcb-400/40 bg-jcb-400/10 px-4 py-2.5 text-sm font-bold text-jcb-400 transition duration-200 hover:bg-jcb-400 hover:text-asphalt-950 active:scale-[0.98]"
                >
                  Book {machine.name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
