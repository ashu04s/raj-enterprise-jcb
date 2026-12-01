import React, { useEffect, useState } from 'react';
import { MessageCircle, Copy, Check, PhoneCall, Mail, MapPin, Clock } from 'lucide-react';
import { businessConfig, servicesData, fleetData } from '../config/businessConfig';
import Reveal from './Reveal';

const BILLING_MODES = [
  'Hours Basis Service',
  'JCB Monthly Service',
  'Full Day Shift',
  'Contract / Lump-Sum',
  'Per Hywa / Trolley Trip',
];

export default function BookingSection({ preselectedService }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: servicesData[0].title,
    billingMode: BILLING_MODES[0],
    location: '',
    workDetails: '',
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildInquiryMessage = () => {
    return [
      `Namaste ${businessConfig.businessName},`,
      `Mujhe JCB / Hywa / Earthmoving work ke liye quote chahiye:`,
      `- Service / Machine: ${form.service}`,
      `- Billing Preference: ${form.billingMode}`,
      `- Site Location: ${form.location || 'Will share on call'}`,
      `- Client Name: ${form.name || 'Not specified'}`,
      `- Contact Number: ${form.phone || 'Not specified'}`,
      `- Work Details: ${form.workDetails || 'Please call to discuss site details'}`,
    ].join('\n');
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const message = buildInquiryMessage();
    const url = `https://wa.me/${businessConfig.whatsappRaw}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="booking" className="border-t border-white/5 bg-asphalt-950 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Info Column */}
          <Reveal direction="left" className="lg:col-span-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-jcb-400">
                Instant Estimate
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                Book JCB &amp; Hywa For Your Site
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Fill in your site requirement below and send it straight to our WhatsApp for a quick
                rate confirmation and on-time machine dispatch.
              </p>

              <div className="glass-panel mt-8 space-y-4 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-jcb-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Direct Call / Booking Desk
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      <a
                        href={`tel:+${businessConfig.phoneRaw}`}
                        className="text-lg font-bold text-white transition hover:text-jcb-400"
                      >
                        {businessConfig.phoneDisplay}
                      </a>
                      {businessConfig.secondaryPhoneDisplay && (
                        <a
                          href={`tel:+${businessConfig.secondaryPhoneRaw}`}
                          className="text-base font-semibold text-slate-200 transition hover:text-jcb-400"
                        >
                          {businessConfig.secondaryPhoneDisplay}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {businessConfig.email && (
                  <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-jcb-400" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Email Inquiry
                      </p>
                      <a
                        href={`mailto:${businessConfig.email}`}
                        className="mt-0.5 block break-all text-sm font-medium text-slate-200 transition hover:text-jcb-400"
                      >
                        {businessConfig.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-jcb-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Service Area
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-200">
                      {businessConfig.serviceArea}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-jcb-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Working Hours
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-200">
                      {businessConfig.workingHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Form Column */}
          <Reveal direction="right" delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="glass-panel rounded-2xl p-6 shadow-2xl sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/10 bg-asphalt-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition duration-200 focus:border-jcb-400 focus:ring-2 focus:ring-jcb-400/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-xl border border-white/10 bg-asphalt-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition duration-200 focus:border-jcb-400 focus:ring-2 focus:ring-jcb-400/20"
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Work / Machine Needed
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-asphalt-950/90 px-4 py-3 text-sm text-white outline-none transition duration-200 focus:border-jcb-400 focus:ring-2 focus:ring-jcb-400/20"
                  >
                    {servicesData.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title} ({s.localTag})
                      </option>
                    ))}
                    {fleetData.map((m) => (
                      <option key={m.name} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Billing Preference
                  </label>
                  <select
                    name="billingMode"
                    value={form.billingMode}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-asphalt-950/90 px-4 py-3 text-sm text-white outline-none transition duration-200 focus:border-jcb-400 focus:ring-2 focus:ring-jcb-400/20"
                  >
                    {BILLING_MODES.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Site Location / Area
                </label>
                <input
                  type="text"
                  name="location"
                  required
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Colony, Sector, Village or Landmark in Greater Noida"
                  className="w-full rounded-xl border border-white/10 bg-asphalt-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition duration-200 focus:border-jcb-400 focus:ring-2 focus:ring-jcb-400/20"
                />
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Work Details (Optional)
                </label>
                <textarea
                  name="workDetails"
                  rows={3}
                  value={form.workDetails}
                  onChange={handleChange}
                  placeholder="E.g., 1000 sq.ft basement 10 ft deep, JCB monthly hire, Hywa soil shifting needed..."
                  className="w-full rounded-xl border border-white/10 bg-asphalt-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition duration-200 focus:border-jcb-400 focus:ring-2 focus:ring-jcb-400/20"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-jcb-400 px-6 py-3.5 text-sm font-bold text-asphalt-950 shadow-lg shadow-jcb-500/20 transition duration-200 hover:bg-jcb-500 active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Inquiry on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-slate-200 transition duration-200 hover:border-jcb-400/50 hover:text-jcb-400 active:scale-[0.98]"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied!' : 'Copy Details'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
