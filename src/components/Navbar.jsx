import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, Code } from 'lucide-react';
import { profileData } from '../data/profile';
import { sectionIds, desktopSectionIds } from '../data/navigation';
import { useLanguage } from '../context/LanguageContext';
import GooeyNav from './common/GooeyNav';
import IconBox from './common/IconBox';

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = desktopSectionIds.map((id) => ({ label: t(`nav.${id}`), href: `#${id}` }));

  // Section ที่ไม่มีในเมนูเดสก์ท็อป จะไฮไลต์รายการก่อนหน้าที่ใกล้ที่สุด
  const activeOrder = sectionIds.indexOf(activeSection);
  const activeNavIndex = desktopSectionIds.filter((id) => sectionIds.indexOf(id) <= activeOrder).length - 1;

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      setIsScrolled(window.scrollY > 20);

      const isPageEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const marker = window.innerHeight * 0.35;
      const passed = sectionIds.filter((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= marker;
      });
      setActiveSection(isPageEnd ? sectionIds[sectionIds.length - 1] : passed[passed.length - 1] || 'home');
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#07090E]/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          aria-label="Back to top"
        >
          <IconBox icon={Code} size="sm" />
          <span className="font-bold text-xl tracking-tight text-white group-hover:text-[#8B5CF6] transition-colors">
            My<span className="text-[#8B5CF6]">Resume</span>
          </span>
        </a>

        {/* Desktop Gooey Navigation */}
        <div className="hidden lg:flex items-center">
          <GooeyNav
            items={navItems}
            activeIndex={activeNavIndex}
            onItemClick={(item) => setActiveSection(item.href.substring(1))}
            particleCount={6}
            particleDistances={[50, 10]}
            animationTime={500}
            colors={[1, 2, 3, 1, 4]}
          />
        </div>

        {/* Desktop Language Switcher & Resume CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language Toggle Button */}
          <div
            className="flex items-center p-1 rounded-xl border border-[#8B5CF6]/40 bg-transparent hover:border-[#8B5CF6] transition-all duration-300 backdrop-blur-sm"
            role="group"
            aria-label="Language Selector"
          >
            <button
              type="button"
              onClick={() => setLanguage('th')}
              className={`min-w-[36px] h-8 px-2 text-xs font-bold rounded-lg transition-all duration-300 cursor-pointer ${
                language === 'th'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'text-[#94A3B8] hover:text-white hover:bg-[#8B5CF6]/10'
              }`}
              aria-label="Switch to Thai language"
              aria-pressed={language === 'th'}
            >
              TH
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`min-w-[36px] h-8 px-2 text-xs font-bold rounded-lg transition-all duration-300 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'text-[#94A3B8] hover:text-white hover:bg-[#8B5CF6]/10'
              }`}
              aria-label="Switch to English language"
              aria-pressed={language === 'en'}
            >
              EN
            </button>
          </div>

          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-transparent hover:bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 hover:border-[#8B5CF6] transition-all duration-300 hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <FileText className="w-4 h-4 text-[#8B5CF6] group-hover:scale-110 transition-transform" />
            <span>RESUME</span>
          </a>
        </div>

        {/* Mobile menu and language toggle */}
        <div className="flex lg:hidden items-center gap-2">
          {/* Mobile Language Switcher */}
          <div
            className="flex items-center p-0.5 rounded-lg border border-[#8B5CF6]/40 bg-transparent"
            role="group"
            aria-label="Mobile Language Selector"
          >
            <button
              type="button"
              onClick={() => setLanguage('th')}
              className={`min-w-[40px] h-9 px-2 text-sm font-bold rounded-md transition-all ${
                language === 'th' ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              TH
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`min-w-[40px] h-9 px-2 text-sm font-bold rounded-md transition-all ${
                language === 'en' ? 'bg-[#8B5CF6] text-white' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#171A21]/80 border border-[#272A33] text-white hover:text-[#8B5CF6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#0F1117]/95 border-b border-[#272A33] backdrop-blur-xl overflow-hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              data-lenis-prevent="true"
              className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 pb-6 max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {sectionIds.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={activeSection === id ? 'true' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center min-h-[44px] px-4 rounded-xl text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B5CF6] transition-colors ${
                    activeSection === id
                      ? 'bg-[#8B5CF6]/15 text-[#A78BFA] font-semibold'
                      : 'text-[#E2E8F0] hover:bg-[#171A21] hover:text-white'
                  }`}
                >
                  {t(`nav.${id}`)}
                </a>
              ))}
              </div>
              <div className="pt-4">
                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full py-3 text-sm font-semibold"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t('hero.downloadResume')}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
