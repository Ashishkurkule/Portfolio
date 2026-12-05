export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  tag: string;
  summary: string;
  highlights: string[];
  stack: string[];
  iconKey: 'commerce' | 'systems' | 'robotics';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  bullets: string[];
}

export const PROFILE = {
  name: 'Ashish Kurkule',
  role: 'Software Engineer',
  tagline: 'Java · Spring Boot · MySQL · AWS',
  intro:
    'Backend engineer building REST APIs, payment and shipping integrations, and distributed background workers.',
  email: 'ashishkurkule@gmail.com',
  githubUrl: 'https://github.com/ashishkurkule',
  linkedinUrl: 'https://linkedin.com/in/ashishkurkule',
  byline: 'Associate Software Engineer at Thinkhumble Creative Solutions, Pune. AWS Cloud Practitioner.',
  location: 'Pune, Maharashtra, India',
  resumeUrl: 'https://drive.google.com/file/d/1_uI4rRz1oQuTsLey-ZvTD2Z306OY9Dkx/view?usp=sharing',
};

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { label: 'Languages', items: ['Java', 'Python', 'SQL'] },
  { label: 'Frameworks', items: ['Spring Boot', 'Spring Data JPA', 'REST APIs'] },
  { label: 'Data & Messaging', items: ['MySQL', 'GCP BigQuery', 'RabbitMQ'] },
  { label: 'Cloud & Tools', items: ['AWS EC2', 'Linux', 'Git', 'Maven', 'FCM'] },
  { label: 'Concepts', items: ['System Design', 'Concurrency', 'Idempotency', 'Webhooks'] },
];

export const PROJECTS: Project[] = [
  {
    id: 'commerce',
    title: 'Commerce & Fulfillment Backend',
    tag: 'Payments · Shipping',
    summary: 'Checkout, payments and shipping for digital and physical products.',
    highlights: [
      'Razorpay order, capture, refund and webhook verification',
      'Shiprocket rate calculation and fulfillment',
      'TTL config cache kept consistent across instances',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'Razorpay', 'Shiprocket', 'AWS EC2'],
    iconKey: 'commerce',
  },
  {
    id: 'workers',
    title: 'Notification & Deep Link Services',
    tag: 'Concurrency · Workers',
    summary: 'Multi-instance push and email workers with safe job claiming.',
    highlights: [
      'MySQL FOR UPDATE SKIP LOCKED for atomic job claiming',
      'Per-recipient delivery logs with bounded retries',
      'Audience queries across MySQL and BigQuery',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'BigQuery', 'RabbitMQ', 'FCM'],
    iconKey: 'systems',
  },
  {
    id: 'robotics',
    title: 'Rover Perception Pipeline',
    tag: 'Python · Computer Vision',
    summary: 'Offboard vision pipeline for ESP32-based educational robot kits.',
    highlights: [
      'YOLOv8 detection with depth estimation and indoor mapping',
      'Multilingual OCR using PaddleOCR with Tesseract fallback',
      'Camera and ultrasonic sensor stream synchronization',
    ],
    stack: ['Python', 'ESP32', 'YOLOv8', 'PaddleOCR', 'Tesseract'],
    iconKey: 'robotics',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'ase',
    role: 'Associate Software Engineer',
    company: 'Thinkhumble Creative Solutions',
    type: 'Full-time',
    period: 'Jul 2026 – Present',
    bullets: [
      'Built checkout, payment orchestration and webhook workflows with Spring Boot, MySQL and Razorpay.',
      'Integrated Shiprocket rates and fulfillment for physical product orders.',
      'Maintained distributed FCM and email workers using row-level locking and bounded retries.',
      'Built deferred deep links with rate limiting and scheduled cleanup jobs.',
      'Supported AWS EC2 deployments and MySQL query debugging.',
    ],
  },
  {
    id: 'intern',
    role: 'Software Engineer Intern',
    company: 'Thinkhumble Creative Solutions',
    type: 'Internship',
    period: 'Mar 2026 – Jun 2026',
    bullets: [
      'Developed REST APIs with Spring Boot and Spring Data JPA.',
      'Contributed to FCM notifications, webhook processing and deep link routing.',
      'Assisted with multi-module Maven builds and AWS EC2 deployments.',
    ],
  },
];
