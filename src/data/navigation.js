// ลำดับ Section ทั้งหมดบนหน้าเว็บ (ใช้ในเมนูมือถือและ Footer)
export const sectionIds = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'activities',
  'education',
  'github',
  'contact'
];

// Section ที่แสดงในแถบเมนูเดสก์ท็อป
export const desktopSectionIds = sectionIds.filter((id) => id !== 'activities' && id !== 'github');
