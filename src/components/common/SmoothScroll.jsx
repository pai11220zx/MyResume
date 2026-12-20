import React, { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export default function SmoothScroll({ children }) {
  useEffect(() => {
    // Initialize Lenis physics-based inertial smooth scrolling
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.0,
      infinite: false,
      syncTouch: false
    });

    window.__lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // เปิดลิงก์ตรง เช่น /#projects: เนื้อหาถูก render หลังเบราว์เซอร์หา hash จึงต้องเลื่อนให้เอง
  useEffect(() => {
    const navigation = performance.getEntriesByType('navigation')[0];
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target || (navigation && navigation.type !== 'navigate')) return undefined;

    const scrollToTarget = () => target.scrollIntoView({ behavior: 'instant', block: 'start' });
    const controller = new AbortController();
    const stop = () => controller.abort();
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((type) => {
      window.addEventListener(type, stop, { passive: true, signal: controller.signal });
    });

    scrollToTarget();
    // จัดตำแหน่งอีกครั้งหลังฟอนต์โหลด เว้นแต่ผู้ใช้เริ่มเลื่อนเองแล้ว
    document.fonts.ready.then(() => {
      requestAnimationFrame(() => {
        if (!controller.signal.aborted) scrollToTarget();
        stop();
      });
    });

    return stop;
  }, []);

  return <>{children}</>;
}
