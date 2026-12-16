// Central configuration & content for Sastha Educational Service & Construction.
// Search for REPLACE_ comments when updating business info, placeholders, or links.

export const SITE_CONFIG = {
  brandShort: 'SASTHA',
  brandFull: 'Sastha Educational Service & Construction',
  tagline: 'Educational Service & Construction',
  locationShort: 'Chinnasalem, Tamil Nadu',
  // REPLACE_WHATSAPP_NUMBER: Confirm 10-digit WhatsApp number with 91 country code
  whatsappNumber: '916382027588',
  primaryPhone: '6382027588',
  secondaryPhone: '8778978762',
  addressLines: [
    'Complex 08, Mongilpadi Road,',
    'Chinnasalem 606201, Tamil Nadu'
  ],
  landmark: 'Near Sengunthar 1st Street',
  // REPLACE_HOURS: Update with exact office opening hours
  workingHours: [
    'Monday - Saturday: 9:30 AM - 7:30 PM',
    'Sunday: By Appointment (Placeholder)'
  ],
  // REPLACE_MAP_EMBED: Paste your exact Google Maps Share -> Embed a map iframe URL
  mapEmbedUrl:
    'https://www.google.com/maps?q=Complex%2008,%20Mongilpadi%20Road,%20Chinnasalem%20606201,%20Tamil%20Nadu&output=embed',
  // REPLACE_SOCIAL_LINKS: Replace '#' placeholders with your real profile URLs
  socialLinks: {
    instagram: '',
    facebook: '',
    youtube: ''
  }
};

export const NAV_LINKS = [
  { href: '#courses', label: 'Courses' },
  { href: '#zones', label: 'College Zones' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#construction', label: 'Construction' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

export const COURSES = [
  {
    id: 'engineering',
    title: 'Engineering',
    desc: 'Guidance for top Anna University affiliated and autonomous engineering colleges with strong placement support.',
    tag: 'TNEA & Management',
    icon: 'gear',
    tone: 'maroon'
  },
  {
    id: 'be-btech',
    title: 'B.E / B.Tech',
    desc: 'CSE, AI & Data Science, ECE, EEE, Mechanical, Civil, IT and lateral entry admissions across Tamil Nadu.',
    tag: '4-Year & Lateral Entry',
    icon: 'chip',
    tone: 'gold'
  },
  {
    id: 'law',
    title: 'Law',
    desc: 'Admission support for 5-year integrated B.A. LL.B / B.B.A. LL.B and 3-year LL.B BCI-approved law colleges.',
    tag: '3-Year & 5-Year LL.B',
    icon: 'scale',
    tone: 'maroon'
  },
  {
    id: 'allied-health',
    title: 'Allied Health Science',
    desc: 'B.Sc Cardiac Technology, Radiology, Operation Theatre, Optometry, Dialysis and Medical Lab Technology.',
    tag: 'Clinical & Paramedical',
    icon: 'pulse',
    tone: 'green'
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy',
    desc: 'PCI-approved D.Pharm, B.Pharm and Pharm.D seats in reputed institutions with hospital & lab training.',
    tag: 'D.Pharm / B.Pharm',
    icon: 'capsule',
    tone: 'green'
  },
  {
    id: 'agri',
    title: 'Agri',
    desc: 'B.Sc. (Hons.) Agriculture, Horticulture and Agricultural Engineering options in recognized agricultural campuses.',
    tag: 'B.Sc Agri & Allied',
    icon: 'leaf',
    tone: 'gold'
  },
  {
    id: 'ug',
    title: 'UG Programs',
    desc: 'B.Sc, B.Com, BBA, BCA, B.A and specialized undergraduate degrees in leading Arts & Science colleges.',
    tag: 'Arts, Science & Commerce',
    icon: 'cap',
    tone: 'maroon'
  },
  {
    id: 'pg',
    title: 'PG Programs',
    desc: 'MBA, MCA, M.E / M.Tech, M.Sc and M.Com admissions tailored to working graduates and freshers.',
    tag: 'MBA / MCA / M.E / M.Sc',
    icon: 'book',
    tone: 'gold'
  }
];

export const COLLEGE_ZONES = [
  {
    city: 'Coimbatore',
    badge: 'Tech & Campus Hub',
    desc: 'Top-ranked engineering, B.E/B.Tech, Arts & Science, Allied Health and MBA colleges with vibrant industry exposure.'
  },
  {
    city: 'Chennai',
    badge: 'Metro Universities',
    desc: 'Leading universities and autonomous institutes for Engineering, Law, Pharmacy, IT and corporate placements.'
  },
  {
    city: 'Salem',
    badge: 'Nearby Regional Hub',
    desc: 'Convenient, accessible colleges near Chinnasalem & Kallakurichi for Engineering, Pharmacy, Agri and UG/PG.'
  },
  {
    city: 'Namakkal',
    badge: 'Professional Colleges',
    desc: 'Trusted institutions known for disciplined academics, Engineering, Pharmacy, Allied Health and affordable hostels.'
  },
  {
    city: 'Erode',
    badge: 'Academic Excellence',
    desc: 'Reputed engineering, B.Tech, Pharmacy and Arts & Science colleges with strong student support and safe campuses.'
  },
  {
    city: 'Trichy',
    badge: 'Heritage Education',
    desc: 'Established autonomous colleges and universities offering Engineering, Agri, Law and Arts & Science streams.'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: '100% Free Counselling',
    desc: 'No consultancy fee for career guidance, course comparison, or college shortlisting. Transparent advice always.',
    icon: 'rupee'
  },
  {
    title: 'Local Chinnasalem Support',
    desc: 'Meet us directly at Mongilpadi Road, Chinnasalem. Parents can discuss fees and safety face-to-face before deciding.',
    icon: 'pin'
  },
  {
    title: 'Multi-City College Options',
    desc: 'Compare colleges across Coimbatore, Chennai, Salem, Namakkal, Erode and Trichy in one place.',
    icon: 'globe'
  },
  {
    title: 'End-to-End Admission Help',
    desc: 'From application submission and seat confirmation to hostel guidance, we assist at every step.',
    icon: 'doc'
  },
  {
    title: 'Scholarship & Document Guidance',
    desc: 'Clear checklist help for First Graduate, merit, and government scholarship eligibility and documentation.',
    icon: 'award'
  }
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Enquire',
    desc: 'Call us, send a WhatsApp enquiry, or visit Complex 08, Mongilpadi Road with your marks and interests.'
  },
  {
    num: '02',
    title: 'Free Counselling',
    desc: 'Discuss suitable courses, career scope, fee ranges and scholarship eligibility with our advisor.'
  },
  {
    num: '03',
    title: 'College Selection',
    desc: 'Shortlist accredited colleges in your preferred zone — Coimbatore, Chennai, Salem, Namakkal, Erode or Trichy.'
  },
  {
    num: '04',
    title: 'Admission',
    desc: 'Complete documentation and application formalities smoothly to confirm your seat on time.'
  }
];

// REPLACE_PLACEHOLDER_TEXT: Edit these 3 construction cards with your exact offerings
export const CONSTRUCTION_SERVICES = [
  {
    title: 'Residential Building',
    desc: 'Complete new home construction from foundation to finishing with quality materials and timely handover.',
    icon: 'home',
    tone: 'gold'
  },
  {
    title: 'Renovation & Remodelling',
    desc: 'Room extensions, kitchen/elevation upgrades, waterproofing and structural repair for existing homes.',
    icon: 'wrench',
    tone: 'green'
  },
  {
    title: 'Planning & Estimation',
    desc: 'Clear floor plans, Vasthu-friendly layouts, BOQ material quantities and transparent budget estimates before starting.',
    icon: 'blueprint',
    tone: 'maroon'
  }
];

// REPLACE_TESTIMONIALS: Swap with genuine student/parent reviews before going live
export const TESTIMONIALS = [
  {
    quote:
      'We were confused about Coimbatore vs Salem engineering colleges. Sastha explained the fee structure and hostel options clearly without charging any counselling fee.',
    author: 'Karthik R. (Placeholder)',
    meta: 'B.E. CSE Student • Chinnasalem'
  },
  {
    quote:
      'Very helpful local support right here in Chinnasalem. They guided our daughter for B.Pharm admission and helped us prepare all scholarship documents.',
    author: 'Selvamani M. (Placeholder)',
    meta: 'Parent • Kallakurichi District'
  },
  {
    quote:
      'Got quick admission options for Allied Health Science in Trichy and Erode. Clear communication on every call and WhatsApp message.',
    author: 'Priya S. (Placeholder)',
    meta: 'Allied Health Student • Chinnasalem'
  }
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'Is the career and college admission counselling really free?',
    answer:
      'Yes. Our counselling, course comparison, and college shortlisting guidance are completely free for students and parents. Visit our Chinnasalem office or call us to get started.'
  },
  {
    id: 'faq-2',
    question: 'Which courses and degrees can Sastha help me apply for?',
    answer:
      'We guide students for Engineering (B.E / B.Tech), Law, Allied Health Science, Pharmacy, Agriculture (Agri), as well as Arts & Science UG and PG programs (MBA, MCA, M.E, M.Sc).'
  },
  {
    id: 'faq-3',
    question: 'Which cities do you cover for college admissions?',
    answer:
      'We assist with college admissions across 6 major zones in Tamil Nadu: Coimbatore, Chennai, Salem, Namakkal, Erode, and Trichy.'
  },
  {
    id: 'faq-4',
    question: 'Do you help with scholarships and admission documentation?',
    answer:
      'Yes. We provide a clear checklist of required certificates (10th/12th mark sheets, TC, community, nativity, First Graduate certificate where applicable) and guide families on scholarship opportunities.'
  },
  {
    id: 'faq-5',
    question: 'How do I request a construction plan or building estimate?',
    answer:
      'Select "Construction Services" in the enquiry form below or call 6382027588 / 8778978762 to schedule a discussion for residential building, renovation, or planning & estimation.'
  }
];

export const COURSE_OPTIONS = [
  'Engineering (B.E / B.Tech)',
  'Law (LL.B / B.A. LL.B)',
  'Allied Health Science',
  'Pharmacy (D.Pharm / B.Pharm)',
  'Agri (B.Sc Agriculture)',
  'UG (Arts, Science & Commerce)',
  'PG (MBA, MCA, M.E, M.Sc)',
  'Construction - Residential Building',
  'Construction - Renovation / Planning'
];

export const CITY_OPTIONS = [
  'Coimbatore',
  'Chennai',
  'Salem',
  'Namakkal',
  'Erode',
  'Trichy',
  'Chinnasalem (Construction)'
];
