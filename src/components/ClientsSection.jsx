import React from 'react';
import {
  Building2,
  Award,
  ShieldCheck,
  Clock,
  Wrench,
  BadgeIndianRupee,
  Handshake,
  Users,
} from 'lucide-react';
import {
  esteemedClients,
  featuredClients,
  whyChooseUsData,
  businessConfig,
} from '../config/businessConfig';
import Reveal from './Reveal';

const BENEFIT_ICONS = [Users, Clock, Wrench, BadgeIndianRupee, ShieldCheck, Handshake];

export default function ClientsSection() {
  return (
    <section
      id="clients"
      className="overflow-hidden border-t border-white/5 bg-asphalt-900 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal direction="blur">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-jcb-400">
                Trusted Across Greater Noida &amp; NCR
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                Our Esteemed Clients
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-jcb-400/35 bg-jcb-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-jcb-400 md:self-auto">
              <Award className="h-4 w-4 shrink-0" />
              Serving 20+ Leading Clients &amp; Counting
            </div>
          </div>
        </Reveal>

        {/* Featured / New Partners */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {featuredClients.map((client, idx) => (
            <Reveal
              key={client.name}
              delay={idx * 80}
              direction={idx % 2 === 0 ? 'left' : 'right'}
            >
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-jcb-400/35 bg-gradient-to-r from-jcb-400/10 via-asphalt-950/90 to-asphalt-950/90 px-5 py-4 transition duration-300 hover:-translate-y-0.5 hover:border-jcb-400/60 hover:shadow-lg hover:shadow-jcb-500/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-jcb-400/15 text-jcb-400">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <span className="font-display text-lg font-bold uppercase tracking-wide text-white sm:text-xl">
                    {client.name}
                  </span>
                </div>
                <span className="shrink-0 rounded-full bg-jcb-400 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-asphalt-950">
                  {client.badge}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Esteemed Clients Grid */}
        <Reveal delay={100} direction="zoom">
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
            {esteemedClients.map((client) => (
              <div
                key={client}
                className="flex min-h-[58px] items-center justify-center rounded-xl border border-white/10 bg-asphalt-950/80 px-3 py-3 text-center text-xs font-semibold tracking-wide text-slate-200 transition duration-300 hover:-translate-y-0.5 hover:border-jcb-400/50 hover:bg-asphalt-950 hover:text-jcb-400 hover:shadow-md hover:shadow-jcb-500/10 active:scale-[0.98] sm:text-sm"
              >
                {client}
              </div>
            ))}
          </div>
        </Reveal>

        {/* Why Choose Raj Enterprise */}
        <div className="mt-14 border-t border-white/10 pt-12">
          <Reveal direction="blur">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-jcb-400">
                  Why Choose {businessConfig.businessName}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
                  Reliable, Efficient &amp; Affordable Services
                </h3>
              </div>
              <p className="text-sm font-medium text-jcb-400">{businessConfig.closingSlogan}</p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUsData.map((item, idx) => {
              const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <Reveal key={item.title} delay={idx * 65} direction="zoom" className="h-full">
                  <div className="premium-card flex h-full items-start gap-3.5 rounded-2xl p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-jcb-400/15 text-jcb-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
