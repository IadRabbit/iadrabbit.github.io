export const profile = {
  firstName: 'Federico',
  lastName: 'Zota',
  middleName: 'Gabriel',
  handle: 'iadrabbit',
  role: 'DevSecOps / Tech Architect',
  location: 'Turin, Italy',
  email: 'fedzotwork@gmail.com',
  github: 'https://github.com/iadrabbit',
  linkedin: 'https://www.linkedin.com/in/federico-zota-0268bb215/',
  telegram: { handle: 'iadrabbit', url: 'https://t.me/iadrabbit' },
  signal: {
    username: 'iadrabbit.88',
    url: 'https://signal.me/#eu/whQQwFECBiHawFjzWiHz_xlV14WGgCVVlphLt4AqzCGr0k3gMc5JdIAp9M_-W4_m',
  },
  cv: '/cv/federico_zota_cv.pdf',
  gpg: {
    url: '/.well-known/docs_key_pub.gpg',
    fingerprint: '3B76 D802 5EB3 6247 9FB6  F084 DB7D ADC1 C8DE 4F03',
  },
  about:
    "Geek with a passion for cyber-security and for building amazing & 'secure' things with technology. Always looking for challenging experiences that let me grow my skills. I also love teaching & helping others solve problems: it's the best way to understand things deeper and strengthen my own knowledge. I'm one of the organizers of Meethack, a hackerspace community.",
  traits: ['Keen', 'Forward Thinking', 'Empathic', 'Altruist', 'Self Taught', 'Focused'],
  specializations: ['DevOps', 'Pentesting', 'Custom Databases', 'Design Thinking'],
};

export type Job = {
  company: string;
  role: string;
  /** 'YYYY-MM' when the month is known, otherwise 'YYYY'. Omit `end` if ongoing. */
  start: string;
  end?: string;
  current?: boolean;
  /** shown in the timeline but not counted as a company (e.g. volunteering) */
  community?: boolean;
  tags: string[];
  points: string[];
};

const rawExperience: Job[] = [
  {
    company: 'Sicuranext',
    role: 'DevSecOps / Tech Architect',
    start: '2025-09',
    current: true,
    tags: ['AWS', 'ECS', 'GitHub Actions', 'FastAPI', 'Lambda', 'OpenTelemetry'],
    points: [
      'Proposing architectural solutions',
      'Set up AWS IdP to manage access to all organization resources',
      'GitHub CI/CD pipelines',
      'Infrastructure cost management',
      'Autoscaling workloads with ECS',
      'Python FastAPI / Lambda development',
      'Elastic alarms & monitoring with otelcol',
    ],
  },
  {
    company: 'Meethack',
    role: 'Event Organizer',
    start: '2024-04',
    current: true,
    community: true,
    tags: ['Hackerspace', 'CTF', 'Events'],
    points: [
      'Organizing a Turin hackerspace for professionals, students & enthusiasts of cyber security',
      'Evenings on web & binary vulnerability research, pentests, IoT & mobile research',
      'CTF challenges, talks and much more',
    ],
  },
  {
    company: 'Accenture Technology',
    role: 'DevSecOps / Tech Architect Analyst',
    start: '2023-11',
    end: '2025-09',
    tags: ['Jenkins', 'OAuth2', 'EKS', 'Vault', 'Terraform', 'WAF'],
    points: [
      'Code quality & security checks on Jenkins pipelines',
      'Securing APIs with the OAuth2 framework',
      'CloudTrail / Athena for API call monitoring & incident response',
      'Infrastructure delivery with Terraform',
      'EKS cluster maintainer (kustomize, Vault integration, network traffic)',
      'Microservices & infrastructure troubleshooting',
      'Protecting CloudFront / ALB / API Gateway resources with WAF',
    ],
  },
  {
    company: 'Helitec S.r.l.',
    role: 'Full Stack & SysAdmin',
    start: '2022',
    end: '2024',
    tags: ['Django', 'SQL', 'Docker Compose'],
    points: [
      'Web application to manage company projects data & work hours (Django + HTML/JS/CSS)',
      'Database design',
      'Deployment with Docker Compose',
    ],
  },
  {
    company: 'Storm Reply',
    role: 'Junior Cloud Engineering Consultant',
    start: '2021-10',
    end: '2022-09',
    tags: ['AWS IAM', 'Zabbix', 'Terraform', 'Kubernetes'],
    points: [
      'AWS IAM management',
      'Maintaining applications & services running on AWS',
      'Monitoring agents & servers with Zabbix',
      'Managing infrastructure with Terraform',
      'Basic Kubernetes management',
      'Scripting to speed up processes',
    ],
  },
  {
    company: 'Tutoring',
    role: 'Basic Web Development Teacher',
    start: '2021',
    end: '2023',
    tags: ['PHP', 'JS', 'OOP'],
    points: [
      'Building & explaining web applications in PHP, JS, HTML & CSS',
      'Teaching basic programming concepts: OOP & basic data structures',
    ],
  },
];

/* ---------- date helpers ---------- */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const hasMonth = (d: string) => d.length > 4;
const fmt = (d: string) => (hasMonth(d) ? `${MONTHS[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}` : d.slice(0, 4));
const nowValue = () => {
  const n = new Date();
  return n.getFullYear() + n.getMonth() / 12 + n.getDate() / 365;
};
/** Date as a fractional year. Year-only dates sit mid-year (best guess). */
export const toYear = (d: string | undefined, edge: 'start' | 'end'): number => {
  if (!d) return nowValue();
  const y = Number(d.slice(0, 4));
  if (!hasMonth(d)) return y + 0.5;
  const m = Number(d.slice(5, 7));
  return edge === 'start' ? y + (m - 1) / 12 : y + m / 12;
};


export const experience = rawExperience.map((j) => ({
  ...j,
  period: `${fmt(j.start)} — ${j.end ? fmt(j.end) : 'Now'}`,
}));

const firstJob = Math.min(...experience.filter((j) => !j.community).map((j) => toYear(j.start, 'start')));

export const stats = [
  { value: Math.floor(nowValue() - firstJob), suffix: '', label: 'years in tech' },
  { value: new Set(experience.filter((j) => !j.community && j.company !== 'Tutoring').map((j) => j.company)).size, suffix: '', label: 'companies' },
  { value: 2, suffix: '', label: 'security certifications' },
  { value: 1, suffix: 'st', label: 'place m0lecon CTF 2022' },
];

export const skillGroups = [
  {
    title: 'Cloud & Infra',
    icon: 'cloud',
    items: ['AWS (EC2, IAM, S3, WAF, ECS, EKS)', 'Terraform', 'Docker', 'Kubernetes', 'Linux'],
  },
  {
    title: 'Security',
    icon: 'shield',
    items: ['Pentesting', 'WAF', 'OAuth2', 'CloudTrail / Athena IR', 'Pipeline security checks'],
  },
  {
    title: 'Development',
    icon: 'code',
    items: ['Python (Django, FastAPI, boto3)', 'Telegram Bots', 'PHP', 'SQL', 'HTML / CSS / JS'],
  },
  {
    title: 'CI/CD & Ops',
    icon: 'pipeline',
    items: ['GitHub Actions', 'Jenkins', 'OpenTelemetry', 'Elastic', 'Zabbix'],
  },
];

export const marquee = [
  'AWS', 'Terraform', 'Kubernetes', 'Docker', 'Python', 'FastAPI', 'Django', 'Jenkins',
  'GitHub Actions', 'Linux', 'Vault', 'WAF', 'OAuth2', 'ECS', 'EKS', 'Lambda', 'Zabbix',
  'OpenTelemetry', 'Elastic', 'SQL', 'PHP', 'boto3',
];

export const projects = [
  {
    title: 'RemoteDomotic',
    kind: 'Project',
    text: 'Web app for managing the IoT devices in your home. Also my degree project.',
    tags: ['IoT', 'Web App'],
  },
  {
    title: 'Edisu Study-Room Bot',
    kind: 'Project',
    text: 'Telegram bot for booking seats in the Edisu Piemonte study rooms.',
    tags: ['Python', 'Telegram'],
  },
  {
    title: 'm0lecon Beginner CTF',
    kind: 'Achievement',
    text: 'First place at the m0lecon beginner CTF 2022.',
    tags: ['CTF', '1st place'],
    href: 'https://www.linkedin.com/posts/federico-zota-0268bb215_team-experience-students-activity-6999742326067621888-DBSa',
  },
  {
    title: 'Meethack',
    kind: 'Community',
    text: 'Organizer of Meethack, a hackerspace community.',
    tags: ['Hackerspace', 'Community'],
    href: 'https://meethack.it/about/',
  },
  {
    title: 'CEH',
    kind: 'Certification',
    text: 'EC-Council Certified Ethical Hacker.',
    tags: ['Offensive Security'],
    href: 'https://aspen.eccouncil.org/VerifyBadge?type=certification&a=6ry9osKzvof1LJu4YG1biCRKqSZY2KwAd98wCUEHU5Q%3D',
  },
  {
    title: 'Google Cybersecurity',
    kind: 'Certification',
    text: 'Google Cybersecurity Professional Certificate.',
    tags: ['Blue Team'],
    href: 'https://www.coursera.org/account/accomplishments/professional-cert/DGXRJ8CK795D',
  },
];

export const education = [
  {
    school: 'University of Turin',
    title: 'Computer Science',
    period: '2024 — Now',
    points: [],
  },
  {
    school: 'Turin, Italy',
    title: 'Politecnico di Torino',
    period: '2022 — 2023',
    points: [],
  },
  {
    school: 'I.T.I. Majorana, Grugliasco',
    title: 'Technical Institute — I.C.T.',
    period: '2016 — 2021',
    points: ['Graduated with 100/100', 'Erasmus+ exchange program', 'Degree project: "RemoteDomotic"'],
  },
];

export const languages = [
  { name: 'Italian', level: 'Native', pct: 100 },
  { name: 'Romanian', level: 'Native', pct: 100 },
  { name: 'English', level: 'B2', pct: 72 },
];

export const hobbies = ['Hiking', 'CTF player', 'Free running'];

