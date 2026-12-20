import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Mail, Phone } from 'lucide-react';
import { GithubIcon } from './Icons';
import { profileData } from '../data/profile';
import { useLanguage } from '../context/LanguageContext';
import DepthText from './common/DepthText';

export default function Hero() {
  const { t, getLocalized } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        {/* Intro Greeting */}
        <div className="text-base sm:text-lg font-semibold text-secondary-readable mb-4">
          {t('hero.greeting')}
        </div>

        {/* 3D DepthText Name */}
        <div className="mb-6 flex justify-center py-2">
          <DepthText
            text={getLocalized(profileData.name)}
            layers={16}
            depth={2.2}
            faceColor="#FFFFFF"
            depthColor="#7C3AED"
            tilt={8}
            pointerTracking
            smoothing={0.14}
            perspective={950}
            autoOrbit
            orbitSpeed={0.3}
            fontSize="clamp(2.2rem, 6.5vw, 5.2rem)"
            fontWeight={900}
            shadow
          />
        </div>

        {/* Subtitle / Role & Affiliation */}
        <div className="max-w-5xl mx-auto mb-4 flex flex-col items-center">
          <h2 className="text-xl sm:text-2xl font-semibold text-title-readable leading-relaxed text-center">
            {getLocalized(profileData.title)}
          </h2>
          <p className="mt-2 text-base text-secondary-readable leading-relaxed text-center text-balance">
            {t('hero.affiliation')}
          </p>
        </div>

        {/* Short Bio / Motto */}
        <div className="max-w-2xl mx-auto mb-8 flex justify-center">
          <p className="text-base text-muted-readable leading-relaxed text-center text-balance">
            {getLocalized(profileData.shortBio)}
          </p>
        </div>

        {/* Primary Actions */}
        <div className="mb-6 w-full max-w-xs sm:max-w-none flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <a href="#projects" className="btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <span>{t('hero.viewProjects')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <FileText className="w-4 h-4 text-[#A78BFA]" />
            <span>{t('hero.downloadResume')}</span>
          </a>
        </div>

        {/* Social & Contact Direct Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-center gap-3 text-[#E2E8F0]"
        >
          <a
            href={profileData.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-[#171A21]/70 border border-[#272A33] hover:border-[#8B5CF6]/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] shadow-md"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href={profileData.socialLinks.email}
            className="p-3 rounded-xl bg-[#171A21]/70 border border-[#272A33] hover:border-[#8B5CF6]/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] shadow-md"
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href={profileData.socialLinks.phone}
            className="p-3 rounded-xl bg-[#171A21]/70 border border-[#272A33] hover:border-[#8B5CF6]/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] shadow-md"
            aria-label="Call Phone"
          >
            <Phone className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
