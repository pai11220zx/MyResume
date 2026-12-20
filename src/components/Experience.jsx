import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/experience';
import { useLanguage } from '../context/LanguageContext';
import SectionHeading from './common/SectionHeading';
import Badge from './common/Badge';
import EntryHeader from './common/EntryHeader';

export default function Experience() {
  const { t, getLocalized } = useLanguage();

  return (
    <section id="experience" className="py-24 relative z-10 border-t border-[#272A33]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag={t('experience.tag')}
          title={t('experience.title')}
          description={t('experience.description')}
        />

        {/* Timeline Items */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l border-[#272A33] space-y-12">
          {experienceData.map((item, index) => (
            <motion.div
              key={`${getLocalized(item.role)}-${getLocalized(item.period)}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#0F1117] border-2 border-[#8B5CF6] group-hover:scale-125 transition-transform" />

              <div className="space-y-4">
                <EntryHeader
                  title={getLocalized(item.role)}
                  subtitle={getLocalized(item.organization)}
                  period={getLocalized(item.period)}
                />
                <p className="text-base text-secondary-readable leading-relaxed">{getLocalized(item.description)}</p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-2">
                  {(item.skills || []).map(skill => (
                    <Badge key={skill}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
