import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${businessConfig.whatsappRaw}?text=${encodeURIComponent(
    `Namaste ${businessConfig.businessName}! Mujhe JCB / Hywa booking ke baare mein baat karni hai.`
  )}`;

  return (
    <>
      {/* Mobile Floating Back-to-Top Button */}
      <a
        href="#top"
        aria-label="Back to Top"
        className={`fixed bottom-20 right-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-asphalt-900/95 text-jcb-400 shadow-lg transition-all duration-300 md:hidden ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </a>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-asphalt-950/95 p-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <a
          href={`tel:+${businessConfig.phoneRaw}`}
          className="mr-1.5 inline-flex items-center justify-center gap-2 rounded-xl bg-jcb-400 py-3 text-sm font-bold text-asphalt-950 transition active:scale-[0.98]"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1.5 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-bold text-asphalt-950 transition active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>

      {/* Desktop Floating Actions (Back-to-Top + WhatsApp) */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-center gap-3 md:flex">
        <a
          href="#top"
          aria-label="Back to Top"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-asphalt-900/90 text-slate-200 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-jcb-400 hover:text-jcb-400 ${
            showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          <ArrowUp className="h-5 w-5" />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-asphalt-950 shadow-xl shadow-emerald-500/30 transition duration-300 hover:scale-105 hover:bg-emerald-400"
        >
          <MessageCircle className="h-7 w-7" />
        </a>
      </div>
    </>
  );
}
