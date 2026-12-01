import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import FleetSection from './components/FleetSection';
import ClientsSection from './components/ClientsSection';
import ProcessSection from './components/ProcessSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;
    let rafId = null;
    let anchorRafId = null;
    let isAnchorScrolling = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stopWheelAnimation = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const stopAnchorAnimation = () => {
      if (anchorRafId) {
        cancelAnimationFrame(anchorRafId);
        anchorRafId = null;
      }
      isAnchorScrolling = false;
    };

    // Smooth inertial wheel loop for desktop mouse wheel
    const animateWheel = () => {
      const diff = targetScrollY - currentScrollY;
      if (Math.abs(diff) < 0.45) {
        currentScrollY = targetScrollY;
        window.scrollTo(0, targetScrollY);
        rafId = null;
        return;
      }

      currentScrollY += diff * 0.11;
      window.scrollTo(0, currentScrollY);
      rafId = requestAnimationFrame(animateWheel);
    };

    const handleWheel = (event) => {
      // Allow zoom/pinch, horizontal scroll, and 3D canvas OrbitControls
      if (event.ctrlKey || event.metaKey) return;
      if (event.target.closest('canvas, select, textarea')) return;

      // Skip custom smoothing for high-precision trackpad micro-deltas
      const isTrackpad = event.deltaMode === 0 && Math.abs(event.deltaY) < 40;
      if (isTrackpad) {
        stopWheelAnimation();
        stopAnchorAnimation();
        currentScrollY = window.scrollY;
        targetScrollY = window.scrollY;
        return;
      }

      event.preventDefault();
      stopAnchorAnimation();

      if (!rafId) {
        currentScrollY = window.scrollY;
        targetScrollY = window.scrollY;
      }

      const deltaMultiplier = event.deltaMode === 1 ? 36 : 1;
      targetScrollY = Math.min(
        maxScroll(),
        Math.max(0, targetScrollY + event.deltaY * deltaMultiplier)
      );

      if (!rafId) {
        rafId = requestAnimationFrame(animateWheel);
      }
    };

    const handleNativeScroll = () => {
      if (!rafId && !isAnchorScrolling) {
        currentScrollY = window.scrollY;
        targetScrollY = window.scrollY;
      }
    };

    // Smooth eased scrolling for all in-page section links
    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      const targetEl = document.querySelector(hash);
      if (!targetEl) return;

      event.preventDefault();
      stopWheelAnimation();
      stopAnchorAnimation();

      const navbarOffset = 80;
      const startY = window.scrollY;
      const targetY =
        hash === '#top'
          ? 0
          : Math.min(maxScroll(), targetEl.getBoundingClientRect().top + window.scrollY - navbarOffset);
      const distance = targetY - startY;
      const duration = Math.min(1050, Math.max(520, Math.abs(distance) * 0.5));
      let startTime = null;
      isAnchorScrolling = true;

      const easeInOutQuart = (t) =>
        t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const nextY = startY + distance * easeInOutQuart(progress);
        window.scrollTo(0, nextY);
        currentScrollY = nextY;
        targetScrollY = nextY;

        if (progress < 1) {
          anchorRafId = requestAnimationFrame(step);
        } else {
          isAnchorScrolling = false;
          anchorRafId = null;
        }
      };

      anchorRafId = requestAnimationFrame(step);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    document.addEventListener('click', handleAnchorClick);

    return () => {
      stopWheelAnimation();
      stopAnchorAnimation();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleNativeScroll);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="min-h-screen bg-asphalt-950 text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <FleetSection onSelectService={setSelectedService} />
        <ClientsSection />
        <ProcessSection />
        <BookingSection preselectedService={selectedService} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
