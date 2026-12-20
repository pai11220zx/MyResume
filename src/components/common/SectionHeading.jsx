import React from 'react';

export default function SectionHeading({
  tag,
  title,
  description,
  className = "mb-12",
  align = "center"
}) {
  const isLeft = align === 'left';
  const isRight = align === 'right';

  const containerAlign = isLeft ? 'items-start text-left' : isRight ? 'items-end text-right' : 'items-center text-center';
  const textAlign = isLeft ? 'text-left' : isRight ? 'text-right' : 'text-center';

  return (
    <div className={`flex flex-col ${containerAlign} ${className}`}>
      {tag && (
        <span className="text-sm font-semibold text-[#A78BFA] uppercase tracking-wider mb-2">
          {tag}
        </span>
      )}
      {/* Clean Solid Section Title */}
      <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight text-title-readable ${textAlign}`}>
        {title}
      </h2>

      {/* Section Description */}
      {description && (
        <p className={`mt-3 max-w-2xl text-base text-[#E2E8F0] leading-relaxed text-secondary-readable ${textAlign}`}>
          {description}
        </p>
      )}
    </div>
  );
}
