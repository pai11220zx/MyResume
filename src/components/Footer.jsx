import React from 'react';
import { ArrowUp } from 'lucide-react';
import { profileData } from '../data/profile';
import { sectionIds } from '../data/navigation';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, getLocalized } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-[#272A33]/60 bg-[#05060A]/80 backdrop-blur-md text-[#E2E8F0] text-sm relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <span className="font-bold text-white text-lg text-title-readable">
            My<span className="text-[#8B5CF6]">Resume</span>
          </span>

          {/* Quick Nav Links */}
          <nav aria-label={t('footer.navigationTitle')}>
            <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-medium text-muted-readable">
              {sectionIds.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="inline-flex items-center min-h-[44px] px-3 whitespace-nowrap rounded-lg hover:text-[#A78BFA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                  >
                    {t(`nav.${id}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="w-11 h-11 flex items-center justify-center shrink-0 rounded-xl bg-[#171A21] border border-[#272A33] text-[#E2E8F0] hover:text-white hover:border-[#8B5CF6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] shadow-sm"
            aria-label={t('footer.backToTop')}
            title={t('footer.backToTop')}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-6 pt-6 border-t border-[#272A33]/40 text-center lg:text-left text-xs text-muted-readable">
          © {new Date().getFullYear()} {getLocalized(profileData.name)}. {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}
