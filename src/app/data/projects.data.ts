export interface ProjectOverviewItem {
  icon: string;
  title: string;
  desc: string;
}

export interface ProjectFeatureItem {
  icon: string;
  title: string;
  desc: string;
}

export interface ProjectScreenshot {
  src: string;
  caption?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  categoryBadge: string;
  description: string;
  heroSubtitle: string;
  image: string;
  imageClass?: string;
  technologies: string[];
  demoUrl: string;
  detailRoute: string;
  highlights: string[];
  inProgress?: boolean;
  screenshots: ProjectScreenshot[];
  overview: ProjectOverviewItem[];
  features: ProjectFeatureItem[];
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: 'aredo-hr',
    title: 'Aredo HR',
    subtitle: 'Attendance & HR Mobile App',
    categoryBadge: 'Mobile App · React Native (Expo)',
    description:
      'Built a cross-platform HR and attendance app (Android & iOS) for a company client, covering full employee and department-manager workflows. Features biometric authentication (fingerprint/Face ID), live face capture with backend liveness detection, geofencing-based attendance, and device binding with secure storage.',
    heroSubtitle:
      'A cross-platform HR & Attendance app (Android & iOS) with biometric authentication, geofencing, device binding, and a full employee–manager workflow.',
    image: 'aredo',
    imageClass: '',
    technologies: [
      'React Native (Expo)',
      'TypeScript',
      'React Navigation',
      'TanStack Query',
      'Axios',
      'Biometrics',
      'Geolocation',
      'Secure Storage',
    ],
    demoUrl: '#',
    detailRoute: '/projects/aredo-hr',
    highlights: [
      'Biometric Auth',
      'Geofencing',
      'Device Binding',
      'Cross-Platform',
    ],
    screenshots: [
      { src: '/assets/aredo.png' },
      { src: '/assets/aredo 2.png' },
      { src: '/assets/aredo 3.png' },
    ],
    overview: [],
    features: [],
  },
  {
    slug: 'dr-saif-clinic',
    title: 'Dr. Saif Clinic',
    subtitle: 'ERP & CRM Dashboard',
    categoryBadge: 'Web Application · Healthcare ERP & CRM',
    description:
      'Built a healthcare ERP and CRM dashboard covering patients, appointments, medical records, prescriptions, invoices, services, purchases, suppliers, employees, payroll, vouchers, and reports, with Arabic RTL support.',
    heroSubtitle:
      'A comprehensive healthcare ERP & CRM platform unifying clinical workflows, patient records, billing, inventory, HR payroll, and financial reporting with full Arabic RTL support.',
    image: '/assets/White Smoke.svg',
    imageClass: 'dr-saif-img',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'TanStack Query',
      'Zustand',
      'Tailwind CSS',
      'i18next',
      'RESTful APIs',
    ],
    demoUrl: 'https://saif-aldeen.com/login',
    detailRoute: '/projects/dr-saif-clinic',
    highlights: [
      'Healthcare ERP & CRM',
      'Arabic RTL Support',
      'Business Reports',
    ],
    screenshots: [],
    overview: [
      {
        icon: '🏥',
        title: 'Purpose',
        desc: 'Designed to digitize end-to-end clinic operations—connecting reception, doctors, pharmacy/purchases, accounting, and HR in one unified dashboard.',
      },
      {
        icon: '⚡',
        title: 'Architecture',
        desc: 'Built with React 19, TypeScript, TanStack Query for server-state caching and synchronization, and Zustand for fast client-side UI state.',
      },
      {
        icon: '🌐',
        title: 'Localization & UX',
        desc: 'Full Arabic RTL and English support powered by i18next and Tailwind CSS, tailored for daily high-volume clinical and administrative use.',
      },
    ],
    features: [
      {
        icon: '🩺',
        title: 'Patients & Medical Records',
        desc: 'Complete patient profiles, visit history, medical records, and digital prescriptions organized for quick clinical access.',
      },
      {
        icon: '📅',
        title: 'Appointments & Services',
        desc: 'Scheduling workflows and medical service catalog management with clear status tracking.',
      },
      {
        icon: '🧾',
        title: 'Invoices & Vouchers',
        desc: 'Automated patient billing, payment vouchers, and financial transaction tracking.',
      },
      {
        icon: '📦',
        title: 'Purchases & Suppliers',
        desc: 'Supplier directory and procurement tracking for clinic supplies and medical inventory.',
      },
      {
        icon: '👥',
        title: 'Employees & Payroll',
        desc: 'Staff management, roles, and payroll calculations integrated directly into the ERP.',
      },
      {
        icon: '📊',
        title: 'Business Reports',
        desc: 'Actionable financial and operational reports giving clinic management real-time visibility.',
      },
    ],
  },
  {
    slug: 'react-pos-system',
    title: 'React POS System',
    subtitle: 'POS & Management Dashboard',
    categoryBadge: 'Web Application · Point of Sale & Management',
    description:
      'Developed a responsive POS and management dashboard with reusable components, Zustand state management, Arabic and English localization, RTL/LTR support, responsive layouts, and React Router navigation.',
    heroSubtitle:
      'A fast, responsive Point of Sale and management dashboard engineered with React 19, Zustand, and seamless Arabic/English RTL–LTR switching.',
    image: '/assets/Pasted image.png',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Zustand',
      'i18next',
      'React Router',
    ],
    demoUrl: 'https://react-pos-system-pi.vercel.app/dashboard',
    detailRoute: '/projects/react-pos-system',
    highlights: [
      'Responsive POS',
      'Arabic/English Localization',
      'RTL/LTR Support',
    ],
    screenshots: [],
    overview: [
      {
        icon: '🛒',
        title: 'Purpose',
        desc: 'Streamlines daily point-of-sale checkout, order management, and store analytics in a responsive web interface.',
      },
      {
        icon: '🧱',
        title: 'Component System',
        desc: 'Built around modular, reusable React 19 + TypeScript components with Zustand managing cart and dashboard state cleanly.',
      },
      {
        icon: '🔄',
        title: 'Bilingual RTL/LTR',
        desc: 'Instant Arabic and English localization with automatic layout mirroring via i18next and Tailwind CSS.',
      },
    ],
    features: [
      {
        icon: '💳',
        title: 'Fast Checkout Flow',
        desc: 'Intuitive POS screen optimized for quick item selection, quantity adjustments, and order completion.',
      },
      {
        icon: '📱',
        title: 'Responsive Layouts',
        desc: 'Adapts cleanly across desktop monitors, tablets, and smaller screens.',
      },
      {
        icon: '🌍',
        title: 'Arabic & English Support',
        desc: 'Full i18next integration with dynamic RTL and LTR direction switching.',
      },
      {
        icon: '🧭',
        title: 'Structured Navigation',
        desc: 'Smooth multi-view routing powered by React Router and lightweight Zustand stores.',
      },
    ],
  },
  {
    slug: 'babu-pos',
    title: 'Babu POS / Dashboard',
    subtitle: 'Restaurant POS & Management System',
    categoryBadge: 'Web Application · Restaurant ERP & POS',
    description:
      'Developed a comprehensive restaurant POS and management system supporting Arabic and English localization with dynamic RTL/LTR layout switching. Integrated RESTful APIs across 11+ business modules and built reusable components for POS operations and Dashboard Analytics.',
    heroSubtitle:
      'An enterprise restaurant POS, kitchen station, and management suite spanning 11+ business modules with dynamic Arabic/English RTL–LTR support.',
    image: '/assets/unnamed-transparent.png',
    imageClass: 'babu-img',
    technologies: [
      'Angular',
      'TypeScript',
      'RESTful APIs',
      'ngx-translate',
      'RTL',
    ],
    demoUrl: 'https://pos.babupos.com/#/dashboard',
    detailRoute: '/projects/babu-pos',
    highlights: [
      'RTL/LTR Switching',
      '11+ Business Modules',
      'Kitchen Station',
    ],
    screenshots: [],
    overview: [
      {
        icon: '🍽️',
        title: 'Purpose',
        desc: 'Powers full restaurant operations—from front-of-house POS orders and kitchen stations to back-office analytics and management.',
      },
      {
        icon: '🧩',
        title: '11+ Business Modules',
        desc: 'Integrated RESTful APIs across more than 11 interconnected modules with reusable Angular UI components.',
      },
      {
        icon: '🌐',
        title: 'Dynamic Localization',
        desc: 'Built-in ngx-translate support with real-time RTL/LTR layout switching for bilingual restaurant teams.',
      },
    ],
    features: [
      {
        icon: '🖥️',
        title: 'POS Operations',
        desc: 'Streamlined order taking, table/service handling, and receipt workflows for restaurant cashiers.',
      },
      {
        icon: '👨‍🍳',
        title: 'Kitchen Station',
        desc: 'Dedicated kitchen display and order routing to keep preparation synchronized with front-of-house.',
      },
      {
        icon: '📈',
        title: 'Dashboard Analytics',
        desc: 'Real-time operational metrics and sales summaries built with reusable Angular components.',
      },
      {
        icon: '🔁',
        title: 'RTL / LTR Switching',
        desc: 'Seamless Arabic and English experience without layout breakage across complex tables and forms.',
      },
    ],
  },
  {
    slug: 'cairah',
    title: 'Cairah',
    subtitle: 'AI Mental Health Companion',
    categoryBadge: 'Web Platform · AI Mental Health & Proactive Wellness',
    description:
      'Engineered the official landing page and lead-capture platform for Cairah AI—an AI-powered mental health companion and proactive wellness platform built with Angular 19, GSAP ScrollTrigger, Bootstrap 5, and Reactive Forms.',
    heroSubtitle:
      'An AI-powered mental health companion and proactive wellness platform built around the "Triangle Shield" model—connecting Mind, Sleep, and Nutrition with smooth GSAP storytelling and lead-capture workflows.',
    image: '/cairah_logo.gif',
    imageClass: 'contain-img',
    technologies: [
      'Angular 19',
      'TypeScript',
      'SCSS',
      'Bootstrap 5',
      'GSAP',
      'ScrollTrigger',
      'Reactive Forms',
      'Lucide & Font Awesome',
      'ngx-toastr',
      'ngx-cookie-service',
      'Google Analytics (gtag.js)',
    ],
    demoUrl: 'https://cairah.ai/home',
    detailRoute: '/projects/cairah',
    highlights: ['Triangle Shield Model', 'GSAP ScrollTrigger', 'Early Access & Providers'],
    screenshots: [
      {
        src: 'assets/projects/cairah/cairah-hero.png',
        caption: 'Hero Section — AI Mental Health Companion & Cookie Consent Banner',
      },
      {
        src: 'assets/projects/cairah/cairah-how-it-works.png',
        caption: 'How Cairah Works — 4-Step Connected Care Journey',
      },
      {
        src: 'assets/projects/cairah/cairah-companion-intro.png',
        caption: 'Interactive Companion Intro — Typing Effect & Empathy Demo',
      },
      {
        src: 'assets/projects/cairah/cairah-mind.png',
        caption: 'Triangle Shield (Mind) — Daily Check-ins & Mental Coaching',
      },
      {
        src: 'assets/projects/cairah/cairah-sleep.png',
        caption: 'Triangle Shield (Sleep) — Pattern Tracking & Sleep Assessment',
      },
      {
        src: 'assets/projects/cairah/cairah-nutrition.png',
        caption: 'Triangle Shield (Nutrition) — Personalized Diet Guidance',
      },
      {
        src: 'assets/projects/cairah/cairah-data-stats.png',
        caption: 'What the Data Tells Us — Rotating Global Health Statistics',
      },
      {
        src: 'assets/projects/cairah/cairah-early-access.png',
        caption: 'Early Access Request — Lead Capture & Interest Selection Form',
      },
      {
        src: 'assets/projects/cairah/cairah-dashboard.png',
        caption: 'Cairah Admin Dashboard — Analytics, Early Access, Feedback & Providers',
      },
    ],
    overview: [
      {
        icon: '🧠',
        title: 'AI Companion & Care Coordinator',
        desc: 'Presents Cairah as a judgment-free AI companion that listens via voice or chat, checks in on mood, tracks sleep patterns, and coordinates care with local or virtual clinicians when needed.',
      },
      {
        icon: '🛡️',
        title: 'The "Triangle Shield" Model',
        desc: 'Shifts focus from reactive "sick care" to proactive wellness by uniting three interconnected pillars: Mind (daily coaching), Sleep (pattern tracking & external assessment), and Nutrition (personalized diet ideas).',
      },
      {
        icon: '⚙️',
        title: 'Angular 19 & Motion Architecture',
        desc: 'Built with Angular 19, SCSS, Bootstrap 5, GSAP + ScrollTrigger choreography, Reactive Forms, ngx-toastr notifications, and privacy-aware Google Tag Manager / gtag.js consent mode.',
      },
    ],
    features: [
      {
        icon: '💬',
        title: 'Interactive Companion & Typing Demo',
        desc: 'Engaging "How Cairah Works" typing-effect experience introducing how Cairah listens, guides, coordinates, and syncs with MyChart and Apple Health.',
      },
      {
        icon: '🧘',
        title: 'Mind, Sleep & Nutrition Slides',
        desc: 'Interactive Triangle Shield showcase highlighting mental clarity coaching, sleep red-flag detection (linked to sleep.cairah.ai), and preference-based nutrition plans.',
      },
      {
        icon: '📊',
        title: 'Rotating Health Data Insights',
        desc: '"What the Data Tells Us" section visualizing global mental health statistics with animated bar comparisons and interactive controls.',
      },
      {
        icon: '🚀',
        title: 'Early Access Request (/early-access-request)',
        desc: 'Validated Reactive Form capturing user contact details, primary wellness interests (Mental Health, Sleep, Nutrition), and user/provider role.',
      },
      {
        icon: '🩺',
        title: 'Provider Onboarding (/for-providers)',
        desc: 'Dedicated healthcare provider inquiry flow collecting NPI number, clinical role, telehealth availability, and practice address.',
      },
      {
        icon: '🍪',
        title: 'Cookie Consent & Analytics',
        desc: 'Custom cookie-consent banner and preferences modal powered by ngx-cookie-service integrated with Google Tag Manager & gtag.js consent mode.',
      },
    ],
  },
  {
    slug: 'antika-world',
    title: 'Antika World',
    subtitle: 'Luxury Urban Destination',
    categoryBadge: 'Web Platform · Luxury Hospitality & Retail',
    description:
      'Developed the interactive frontend platform for a luxury urban destination in Sofia, showcasing dynamic business portfolios including co-working spaces, retail, and smart mobility solutions with a focus on immersive user experiences.',
    heroSubtitle:
      'An immersive digital showcase for a luxury urban destination in Sofia—uniting co-working, retail, cultural experiences, and smart mobility.',
    image: '/assets/white-logo.png',
    imageClass: 'contain-img',
    technologies: ['Angular', 'TypeScript', 'SCSS', 'GSAP', 'RESTful APIs'],
    demoUrl: 'https://antika.world/',
    detailRoute: '/projects/antika-world',
    highlights: [
      'Cultural Experiences',
      'Retail Directory',
      'Event Calendar',
    ],
    screenshots: [],
    overview: [
      {
        icon: '🏛️',
        title: 'Purpose',
        desc: 'Presents Antika World’s multi-faceted urban destination in Sofia with a refined, editorial digital presence.',
      },
      {
        icon: '🎨',
        title: 'Interactive Experience',
        desc: 'Engineered with Angular, custom SCSS architecture, and GSAP animations for fluid page transitions.',
      },
      {
        icon: '📡',
        title: 'Dynamic Portfolios',
        desc: 'Connected to RESTful APIs to power live directories, spaces, and destination events.',
      },
    ],
    features: [
      {
        icon: '🎭',
        title: 'Cultural Experiences',
        desc: 'Curated editorial sections highlighting art, hospitality, and community spaces.',
      },
      {
        icon: '🛍️',
        title: 'Retail Directory',
        desc: 'Interactive directory showcasing co-working spaces, retail brands, and smart mobility offerings.',
      },
      {
        icon: '📆',
        title: 'Event Calendar',
        desc: 'Dynamic event listings keeping visitors updated on upcoming destination happenings.',
      },
    ],
  },
  {
    slug: 'deelz-crm',
    title: 'Deelz CRM',
    subtitle: 'Comprehensive Dashboard',
    categoryBadge: 'Web Application · CRM Dashboard',
    description:
      'Built and refactored a comprehensive dashboard project using standalone Angular architecture and Tailwind CSS, resolving complex nested routing structures.',
    heroSubtitle:
      'A modular CRM dashboard refactored onto modern standalone Angular architecture with Tailwind CSS and clean nested routing.',
    image: 'deelz',
    technologies: [
      'Angular',
      'Tailwind CSS',
      'TypeScript',
      'Standalone Components',
    ],
    demoUrl: 'https://deelzweb.dopave.com/',
    detailRoute: '/projects/deelz-crm',
    highlights: ['Nested Routing', 'Standalone Architecture', 'Dashboard UI'],
    screenshots: [],
    overview: [
      {
        icon: '💼',
        title: 'Purpose',
        desc: 'Provides an organized CRM control center for managing deals, clients, and operational workflows.',
      },
      {
        icon: '🏗️',
        title: 'Standalone Architecture',
        desc: 'Refactored onto Angular Standalone Components to reduce bundle overhead and improve maintainability.',
      },
      {
        icon: '🔀',
        title: 'Nested Routing',
        desc: 'Resolved complex multi-level routing hierarchies for seamless navigation across dashboard views.',
      },
    ],
    features: [
      {
        icon: '🧱',
        title: 'Standalone Components',
        desc: 'Clean, decoupled component structure following modern Angular best practices.',
      },
      {
        icon: '🗺️',
        title: 'Complex Nested Routing',
        desc: 'Predictable deep-linking and sub-view navigation across CRM sections.',
      },
      {
        icon: '🎨',
        title: 'Tailwind CSS UI',
        desc: 'Consistent, responsive dashboard styling built with utility-first Tailwind CSS.',
      },
    ],
  },
  {
    slug: 'lms-platform',
    title: 'LMS Platform',
    subtitle: 'Learning Management System',
    categoryBadge: 'Web Application · EdTech (In Progress)',
    description:
      'Developed frontend features for a learning management platform, including responsive course pages, interactive UI components, and selected REST API integrations.',
    heroSubtitle:
      'A modern Learning Management System featuring responsive course experiences, interactive lesson UI, and progress tracking.',
    image: 'lms',
    technologies: ['Angular', 'SCSS', 'RxJS', 'GSAP', 'REST API'],
    demoUrl: '#',
    detailRoute: '/projects/lms-platform',
    highlights: ['Video Streaming', 'Progress Tracking', 'Interactive UI'],
    inProgress: true,
    screenshots: [],
    overview: [
      {
        icon: '📚',
        title: 'Purpose',
        desc: 'Delivers structured online learning with responsive course pages and engaging student progress tracking.',
      },
      {
        icon: '⚙️',
        title: 'Reactive Frontend',
        desc: 'Built with Angular, RxJS streams, SCSS, and GSAP for smooth interactive transitions.',
      },
      {
        icon: '🚧',
        title: 'Status',
        desc: 'Currently in active development with core course modules and REST API integrations underway.',
      },
    ],
    features: [
      {
        icon: '🎥',
        title: 'Video Streaming',
        desc: 'Responsive course lesson player layout designed for distraction-free learning.',
      },
      {
        icon: '✅',
        title: 'Progress Tracking',
        desc: 'Visual completion indicators helping learners track their progress across modules.',
      },
      {
        icon: '✨',
        title: 'Interactive UI',
        desc: 'Polished interactive components enhanced with GSAP transitions and RxJS state handling.',
      },
    ],
  },
];

