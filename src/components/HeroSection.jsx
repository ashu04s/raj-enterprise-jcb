import React from 'react';
import { ArrowRight, MessageCircle, ShieldCheck, Clock, MapPin, Building2, CheckCircle2 } from 'lucide-react';
import Excavator3DScene from './Excavator3DScene';
import { businessConfig } from '../config/businessConfig';

export default function HeroSection() {
  const quickWhatsappUrl = `https://wa.me/${businessConfig.whatsappRaw}?text=${encodeURIComponent(
    `Namaste ${businessConfig.businessName}! Mujhe JCB / Hywa / Earthmoving work ke liye inquiry karni hai.`
  )}`;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-asphalt-950 bg-blueprint-grid bg-grid pb-16 pt-10 sm:pb-24 sm:pt-14"
    >
      {/* Ambient Amber Glow */}
      <div className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-jcb-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-8 h-96 w-96 rounded-full bg-jcb-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="hero-animate lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-jcb-400/30 bg-jcb-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-jcb-400">
                <MapPin className="h-3.5 w-3.5" />
                {businessConfig.serviceArea}
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">
                {businessConfig.pillars.map((pillar, idx) => (
                  <span key={pillar} className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-jcb-400" />
                    {pillar}
                    {idx < businessConfig.pillars.length - 1 && (
                      <span className="ml-1 text-slate-600">&bull;</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-jcb-400/90">
              {businessConfig.slogan}
            </p>

            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
              <span className="text-jcb-400">{businessConfig.businessName}</span> — JCB, Hywa &amp;
              Heavy Equipment Services
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {businessConfig.tagline}. Offering{' '}
              <span className="font-medium text-white">JCB monthly &amp; hours basis service</span>,{' '}
              <span className="font-medium text-white">Hywa &amp; excavator services</span>,
              basement excavation (<span className="font-medium text-white">basement khodna</span>),
              and site development.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-jcb-400 px-6 py-3.5 text-base font-bold text-asphalt-950 shadow-xl shadow-jcb-500/25 transition duration-200 hover:bg-jcb-500 active:scale-[0.98]"
              >
                Get Free Estimate
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={quickWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-base font-semibold text-emerald-300 transition duration-200 hover:bg-emerald-500/20 active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Direct
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="mt-9 grid grid-cols-1 gap-3 border-t border-white/10 pt-7 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-jcb-400" />
                <div>
                  <p className="text-sm font-semibold text-white">Skilled Team &amp; Safety</p>
                  <p className="text-xs text-slate-400">Well-maintained machines</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-jcb-400" />
                <div>
                  <p className="text-sm font-semibold text-white">Monthly &amp; Hours Basis</p>
                  <p className="text-xs text-slate-400">Competitive, honest rates</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-jcb-400" />
                <div>
                  <p className="text-sm font-semibold text-white">20+ Leading Clients</p>
                  <p className="text-xs text-slate-400">Godrej, DLF, ATS, Tata &amp; more</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 3D Interactive Scene Column */}
          <div className="hero-animate-delay-1 lg:col-span-6">
            <Excavator3DScene />
          </div>
        </div>
      </div>
    </section>
  );
}
