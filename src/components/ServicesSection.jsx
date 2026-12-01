import React from 'react';
import {
  Clock,
  Layers,
  Truck,
  HardHat,
  Maximize2,
  Building2,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { servicesData, serviceModes } from '../config/businessConfig';
import Reveal from './Reveal';

const SERVICE_ICONS = {
  'jcb-services': Clock,
  'basement-excavation': Layers,
  'hywa-soil-lifting': Truck,
  'excavator-services': HardHat,
  'site-development': Maximize2,
  'construction-work': Building2,
};

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="relative border-t border-white/5 bg-asphalt-900 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-jcb-400">
                Our Core Work
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                Complete JCB, Hywa &amp; Excavation Services
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
              From monthly and hours-basis JCB hire to Hywa shifting, heavy excavation, site
              development, and all types of construction work.
            </p>
          </div>
        </Reveal>

        {/* Service Tags Strip from Promotional Banners */}
        <Reveal delay={80}>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {serviceModes.map((mode) => (
              <span
                key={mode}
                className="inline-flex items-center gap-1.5 rounded-full border border-jcb-400/25 bg-jcb-400/10 px-3.5 py-1.5 text-xs font-semibold text-jcb-400 transition duration-200 hover:border-jcb-400/60 hover:bg-jcb-400/15"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                {mode}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] || Layers;
            return (
              <Reveal key={service.id} delay={idx * 70} className="h-full">
                <div className="premium-card group flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-jcb-400/15 text-jcb-400 transition duration-300 group-hover:scale-105 group-hover:bg-jcb-400 group-hover:text-asphalt-950">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                        {service.localTag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-jcb-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#booking"
                    onClick={() => onSelectService(service.title)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-jcb-400 transition hover:gap-2.5 hover:text-jcb-500"
                  >
                    Request Rate for This Work
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
