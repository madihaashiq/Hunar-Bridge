export const ROLES = {
  STUDENT: 'student',
  COMPANY: 'company',
  MENTOR: 'mentor',
  ADMIN: 'admin',
};

export const ROLE_DASHBOARD_MAP = {
  [ROLES.STUDENT]: '/student',
  [ROLES.COMPANY]: '/company',
  [ROLES.MENTOR]: '/mentor',
  [ROLES.ADMIN]: '/admin',
};

export const PROJECT_DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];
export const DEVELOPMENT_FIELDS = [
  'Full-Stack Web',
  'Mobile App',
  'AI / Machine Learning',
  'Data Engineering',
  'Cloud & DevOps',
  'Cybersecurity',
  'UI/UX Design',
];

export const MAX_UPLOAD_SIZE_MB = 10;
export const ALLOWED_DOC_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/zip',
];
