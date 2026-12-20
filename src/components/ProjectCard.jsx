import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import Badge from './common/Badge';
import './Projects.css';

const MAX_CARD_TAGS = 4;

/**
 * Reusable ProjectCard Component
 * การ์ดแสดงผลงานโปรเจกต์แต่ละชิ้น (Thumbnail, Title, Tags, Action Buttons)
 * 
 * @param {Object} props
 * @param {Object} props.project - ข้อมูลผลงานโปรเจกต์
 * @param {number} props.index - ลำดับการแสดงผลเพื่อคำนวณ animation delay
 * @param {Function} props.onSelectProject - ฟังก์ชันเรียกเปิดดูรายละเอียดใน Modal
 * @param {Function} props.onTriggerNotice - ฟังก์ชันเรียกแสดงข้อความแจ้งเตือนสถานะผลงาน
 */
export default function ProjectCard({
  project,
  index = 0,
  onSelectProject,
  onTriggerNotice
}) {
  const { t, getLocalized } = useLanguage();

  const projectTitle = getLocalized(project.title);
  const projectDesc = getLocalized(project.description);
  const projectNotice = getLocalized(project.statusNotice);

  const technologies = project.technologies || project.tags || [];

  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectProject(project);
    }
  };

  const hasLiveLink = Boolean(project.demoUrl || project.liveUrl);
  const liveTargetUrl = project.demoUrl || project.liveUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group project-card-container space-y-4"
    >
      {/* Thumbnail Image Container */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`${t('projects.viewDetails')}: ${projectTitle}`}
        className="project-card-thumbnail focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
        onClick={() => onSelectProject(project)}
        onKeyDown={handleCardKeyDown}
      >
        <img
          src={project.image}
          alt={projectTitle}
          loading="lazy"
          decoding="async"
          width="400"
          height="225"
          className="project-card-image"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/90 via-transparent to-transparent opacity-80" />
      </div>

      {/* Content Body */}
      <div className="flex-1 flex flex-col gap-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold leading-relaxed text-title-readable">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              title={projectTitle}
              className="w-full text-left group-hover:text-[#A78BFA] transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <span className="project-card-title">{projectTitle}</span>
            </button>
          </h3>
          <p className="text-sm sm:text-base project-card-description mt-2 leading-relaxed text-muted-readable">
            {projectDesc}
          </p>
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-2">
          {technologies.slice(0, MAX_CARD_TAGS).map((tech) => (
            <Badge key={tech} size="sm">
              {tech}
            </Badge>
          ))}
          {technologies.length > MAX_CARD_TAGS && (
            <Badge size="sm">+{technologies.length - MAX_CARD_TAGS}</Badge>
          )}
        </div>

        {/* Action Links */}
        <div className="mt-auto pt-3 border-t border-[#272A33]/30 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="min-h-[44px] text-sm font-semibold text-[#A78BFA] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded cursor-pointer"
          >
            {t('projects.viewDetails')} &rarr;
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-lg bg-[#0F1117]/80 border border-[#272A33] text-[#E2E8F0] hover:text-white hover:border-[#8B5CF6]/50 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                aria-label="GitHub Repository"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {hasLiveLink ? (
              <a
                href={liveTargetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-lg bg-[#0F1117]/80 border border-[#272A33] text-[#E2E8F0] hover:text-white hover:border-[#8B5CF6]/50 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                aria-label={t('projects.liveDemo')}
                title={t('projects.liveDemo')}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : projectNotice ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onTriggerNotice(projectNotice);
                }}
                className="w-11 h-11 flex items-center justify-center rounded-lg bg-[#0F1117]/80 border border-[#272A33] text-[#E2E8F0] hover:text-white hover:border-[#8B5CF6]/50 transition-colors shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                aria-label={t('projects.liveDemo')}
                title={t('projects.liveDemo')}
              >
                <ExternalLink className="w-4 h-4" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
