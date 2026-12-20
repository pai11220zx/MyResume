import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/education';
import { useLanguage } from '../context/LanguageContext';
import SectionHeading from './common/SectionHeading';
import EntryHeader from './common/EntryHeader';
import IconBox from './common/IconBox';

export default function Education() {
  const { t, getLocalized } = useLanguage();

  return (
    <section id="education" className="py-24 relative z-10 border-t border-[#272A33]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag={t('education.tag')}
          title={t('education.title')}
          description={t('education.description')}
        />

        <div className="max-w-4xl mx-auto space-y-8">
          {educationList.map((edu, idx) => (
            <motion.div
              key={getLocalized(edu.institution) || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="pb-8 border-b border-[#272A33]/30 last:border-b-0"
            >
              <div className="flex items-start gap-4">
                <IconBox icon={GraduationCap} size="md" className="hidden sm:flex" />
                <div className="flex-1 min-w-0 space-y-3">
                  <EntryHeader
                    title={getLocalized(edu.institution)}
                    subtitle={`${getLocalized(edu.degree)} - ${getLocalized(edu.faculty)}`}
                    period={getLocalized(edu.period)}
                    status={getLocalized(edu.status)}
                  />
                  <p className="text-base text-secondary-readable leading-relaxed">
                    {getLocalized(edu.description)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
