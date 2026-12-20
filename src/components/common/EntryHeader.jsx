import React from 'react';
import { Calendar } from 'lucide-react';
import Badge from './Badge';

/**
 * Reusable EntryHeader Component
 * ส่วนหัวของรายการประสบการณ์ การศึกษา และกิจกรรม (ชื่อ, องค์กร, ช่วงเวลา) ให้เรียงรูปแบบเดียวกัน
 */
export default function EntryHeader({ title, subtitle, period, status }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-x-6 gap-y-3">
      <div className="min-w-0">
        <h3 className="text-lg sm:text-xl font-bold leading-snug text-title-readable">{title}</h3>
        {subtitle && (
          <p className="mt-1 text-sm sm:text-base font-medium text-muted-readable">{subtitle}</p>
        )}
      </div>
      <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0">
        <Badge variant="accent" size="md">
          <Calendar className="w-3.5 h-3.5" />
          <span>{period}</span>
        </Badge>
        {status && <span className="text-xs leading-6 font-medium text-muted-readable">{status}</span>}
      </div>
    </div>
  );
}
