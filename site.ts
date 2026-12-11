// Single source of truth. Edit this file to update the website.
export const site = {
  name: 'Arslan Ashraf',
  concept: 'The Art of Becoming',
  statement: 'An evolving professional story.',
  role: 'CA Student | ICAP',
  milestone: 'Three CAF papers cleared',
  location: 'Pakistan',
  linkedin: 'https://www.linkedin.com/in/arslan-ashraf54',
  email: '', // PLACEHOLDER: add a professional email to show it on the site
  cv: '/documents/Arslan-Ashraf-CV.pdf', // button appears only if this file exists
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com', // PLACEHOLDER until deployed
  description:
    'Arslan Ashraf is a Chartered Accountancy student with ICAP who has cleared three CAF papers. Open to entry-level, trainee, internship, accounts, finance and operations roles in Pakistan.',
};

export const photos = {
  hero: { src: '/images/personal/hero.webp', w: 960, h: 1200, alt: 'Arslan Ashraf in a black suit and tie, seated in a dark office' },
  origin: { src: '/images/personal/origin.webp', w: 864, h: 1152, alt: 'Arslan Ashraf resting his head on his hand, with a mug of tea beside him' },
  vision: { src: '/images/personal/vision.webp', w: 720, h: 900, alt: 'Arslan Ashraf standing in a light blazer at an event' },
  connect: { src: '/images/personal/connect.webp', w: 800, h: 800, alt: 'Close portrait of Arslan Ashraf' },
};

export const origin = [
  'I am Arslan Ashraf, a dedicated Chartered Accountancy student pursuing my professional qualification through the Institute of Chartered Accountants of Pakistan (ICAP). I have successfully cleared three papers of the Certificate in Accounting and Finance (CAF).',
  'I am continuously strengthening my academic knowledge, professional capabilities, and understanding of the business and financial world.',
  'I believe professional growth requires more than academic qualifications. It also requires practical skills, effective communication, adaptability, discipline, and the ability to work with people.',
];

// Add new milestones here. status: 'done' fills the dot; anything else shows hollow.
export const timeline = [
  { title: 'Chartered Accountancy', place: 'Institute of Chartered Accountants of Pakistan (ICAP)', text: 'Pursuing the Chartered Accountancy qualification, a long-term part of my professional journey.', badge: 'In progress', done: false },
  { title: 'Certificate in Accounting and Finance (CAF)', place: 'ICAP', text: 'Three papers cleared so far. CAF is not yet complete, and the journey continues.', badge: 'Three papers cleared', done: true },
  { title: 'Next milestone', place: '', text: 'PLACEHOLDER: add the next verified result or date in src/data/site.ts.', badge: 'To be added', done: false },
];
export const studyTraits = ['Analytical thinking', 'Attention to detail', 'Financial understanding', 'Structured problem-solving'];

export const skills = [
  { name: 'Microsoft Excel', points: ['Working with spreadsheets and organised data', 'Understanding spreadsheet-based calculations', 'Developing data organisation and analysis skills'] },
  { name: 'Microsoft Word', points: ['Preparing and formatting professional documents', 'Creating structured reports and written material', 'Organising information clearly'] },
  { name: 'Microsoft PowerPoint', points: ['Preparing structured presentations', 'Presenting information through organised slides', 'Communicating ideas visually and professionally'] },
  { name: 'Communication', points: ['Professional written and verbal communication', 'Sharing ideas clearly', 'Professional interaction and relationship building', 'Listening and collaboration'] },
  { name: 'Professional attributes', points: ['Adaptability', 'Willingness to learn', 'Time management and organisation', 'Responsibility and commitment', 'Problem-solving mindset', 'Continuous professional development'] },
];

export const philosophy = [
  'I believe professional success is built through continuous learning, consistency, practical experience, and meaningful relationships.',
  'I do not consider myself someone who has everything figured out. I see myself as someone actively learning, improving, and preparing for greater responsibilities.',
  'My objective is to make progress, contribute wherever I can, and build a career that reflects professional competence and personal growth.',
];
export const interests = ['Accounting and Finance', 'Auditing and Assurance', 'Taxation', 'Financial Reporting', 'Business Operations', 'Management Accounting', 'Microsoft Excel and Productivity', 'Professional Development'];

export const bring = [
  ['Learning-oriented attitude', 'I value new challenges and the chance to learn from experienced professionals.'],
  ['Academic foundation in accounting and finance', 'Three CAF papers cleared through ICAP, with analytical thinking and attention to detail built through study.'],
  ['Digital working skills', 'Working knowledge of Microsoft Excel, Word and PowerPoint for organised data, documents and presentations.'],
  ['Communication and collaboration', 'Clear written and verbal communication, listening, and the ability to work with people.'],
  ['Commitment and adaptability', 'Time management, organisation, responsibility and a problem-solving mindset.'],
];

export const vision = [
  'My ambition is to establish myself as a capable, knowledgeable, and responsible professional. Chartered Accountancy remains an important part of my long-term journey.',
  'I also recognise the importance of practical workplace experience and understanding the professional environment. I want to associate myself with people and organisations that encourage learning, professional development, responsibility, and meaningful contributions.',
];
export const openTo = ['Entry-level positions', 'Trainee positions', 'Internships', 'Accounts and Finance Support', 'Administrative Support', 'Office and Documentation Management', 'Business Operations', 'Data Entry and Reporting', 'Finance and Accounting Trainee roles', 'Other suitable professional opportunities'];
export const network = ['HR professionals and recruiters', 'Business owners and entrepreneurs', 'Chartered Accountants and finance professionals', 'Managers and experienced professionals', 'Fellow CA, ACCA and finance students', 'Anyone interested in learning and collaboration'];
