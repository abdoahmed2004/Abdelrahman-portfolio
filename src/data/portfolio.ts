/**
 * ─────────────────────────────────────────────────────────────────────────
 *  CENTRAL PORTFOLIO DATA
 *  Edit this ONE file to update the whole website: profile, social links,
 *  expertise, skills, services, experience, projects and education.
 *
 *  Conventions:
 *  - Any link field left as "" (empty string) is automatically hidden in
 *    the UI — nothing fake is ever rendered.
 *  - Do not add statistics, testimonials or achievements that are not real.
 * ─────────────────────────────────────────────────────────────────────────
 */

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  github: string;
  /** Add the real LinkedIn URL here; while empty, LinkedIn buttons are hidden. */
  linkedin: string;
  photo: string;
  photoAlt: string;
  cvPath: string;
  headline: string;
  supportingText: string;
  summary: string[];
  siteUrl: string;
}

export const profile: Profile = {
  name: "Abdelrahman Ahmed",
  title: "Software Engineer | Mobile & Full-Stack Developer",
  location: "Aswan, Egypt",
  email: "abdokhater2000@gmail.com",
  github: "https://github.com/abdoahmed2004",
  linkedin: "", // TODO: add real LinkedIn URL (CVs still contain a placeholder)
  photo: "/images/abdelrahman.jpg",
  photoAlt: "Portrait of Abdelrahman Ahmed in a navy suit",
  cvPath: "/Abdelrahman_Ahmed_CV.pdf",
  headline: "Engineering Ideas Into Complete Software Solutions.",
  supportingText:
    "I am a Software Engineer building mobile applications, web platforms, backend systems, and intelligent software solutions.",
  summary: [
    "I am a Software Engineering graduate with practical experience in mobile application development, backend development, software engineering, system integration, and technical problem-solving.",
    "I enjoy transforming ideas and business requirements into complete software solutions — from system analysis and architecture to implementation, testing, deployment, and maintenance. My technical interests cover mobile applications, web platforms, backend systems, databases, IoT solutions, and intelligent software systems.",
    "I focus on building maintainable, scalable, and reliable software using appropriate technologies and engineering principles.",
  ],
  // Update after deploying (used for SEO/Open Graph absolute URLs).
  siteUrl: "https://abdelrahman-portfolio-ashen.vercel.app",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

/* ── About: software development lifecycle ─────────────────────────────── */

export interface LifecycleStep {
  title: string;
  description: string;
}

export const lifecycle: LifecycleStep[] = [
  {
    title: "Understanding Requirements",
    description:
      "Turning business goals and user needs into clear, testable software requirements.",
  },
  {
    title: "System Analysis",
    description:
      "Analysing workflows, data, constraints and edge cases before writing code.",
  },
  {
    title: "Architecture & Design",
    description:
      "Designing maintainable architectures, APIs and data models that can grow.",
  },
  {
    title: "Development",
    description:
      "Building mobile, web and backend features with clean, reviewable code.",
  },
  {
    title: "Testing",
    description:
      "Verifying behaviour through manual and structured testing, debugging and validation.",
  },
  {
    title: "Deployment",
    description:
      "Preparing production releases — including app store publishing workflows.",
  },
  {
    title: "Maintenance",
    description:
      "Fixing issues, improving performance and evolving the product after launch.",
  },
];

/* ── Engineering expertise ─────────────────────────────────────────────── */

export interface ExpertiseArea {
  /** Key mapped to a Lucide icon in src/components/Expertise.tsx */
  icon: string;
  title: string;
  description: string;
  highlights: string[];
}

export const expertise: ExpertiseArea[] = [
  {
    icon: "smartphone",
    title: "Mobile Engineering",
    description:
      "Cross-platform mobile applications with Flutter and Dart, from architecture and state management to production release on Google Play and the App Store.",
    highlights: ["Flutter & Dart", "BLoC / Cubit", "REST API integration", "App store publishing"],
  },
  {
    icon: "monitor",
    title: "Frontend Engineering",
    description:
      "Responsive web interfaces and admin dashboards with React, JavaScript, HTML and CSS, designed for clarity and usability.",
    highlights: ["React", "JavaScript", "Responsive design", "Admin dashboards"],
  },
  {
    icon: "server",
    title: "Backend Engineering",
    description:
      "Backend services and REST APIs with Node.js, Python, Django and Flask, including authentication and third-party integration.",
    highlights: ["Node.js", "Django & Flask", "REST API design", "Authentication"],
  },
  {
    icon: "database",
    title: "Database Engineering",
    description:
      "Data modelling and integration across relational and NoSQL databases, chosen to fit the application's real access patterns.",
    highlights: ["MongoDB", "PostgreSQL & MySQL", "SQLite", "Firebase Firestore"],
  },
  {
    icon: "cpu",
    title: "IoT & Embedded Systems",
    description:
      "Embedded software on ESP32 with FreeRTOS — sensor integration, real-time task design and communication with backend and AI services.",
    highlights: ["ESP32", "FreeRTOS", "Sensor integration", "Real-time systems"],
  },
  {
    icon: "bug",
    title: "Software Testing",
    description:
      "Structured verification and validation: test planning, black-box and white-box techniques, regression testing and debugging.",
    highlights: ["Test planning", "Black / white box", "Regression testing", "Debugging"],
  },
  {
    icon: "blocks",
    title: "System Integration",
    description:
      "Connecting mobile apps, web dashboards, backends, databases, hardware and ML services into one coherent, working system.",
    highlights: ["API integration", "Hardware ↔ software", "ML service integration", "End-to-end delivery"],
  },
];

/* ── Skills (grouped chips — deliberately no fake percentages) ─────────── */

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    skills: ["Dart", "Python", "JavaScript", "C++", "Java", "C#", "SQL"],
  },
  {
    category: "Mobile Development",
    skills: [
      "Flutter",
      "Dart",
      "BLoC",
      "Cubit",
      "State Management",
      "REST API Integration",
      "Firebase",
      "Authentication",
      "Cross-platform Development",
    ],
  },
  {
    category: "Frontend Development",
    skills: ["React", "JavaScript", "HTML", "CSS", "Responsive Web Design"],
  },
  {
    category: "Backend Development",
    skills: ["Node.js", "Python", "Django", "Flask", "REST API Development", "Backend Integration"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MySQL", "SQLite", "PostgreSQL", "Firebase Firestore"],
  },
  {
    category: "Software Engineering",
    skills: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Software Architecture",
      "Clean Code",
      "SOLID Principles",
      "Git & GitHub",
      "Software Testing",
      "Debugging",
      "API Integration",
    ],
  },
  {
    category: "Testing",
    skills: [
      "Manual Testing",
      "Test Automation Fundamentals",
      "Black Box Testing",
      "White Box Testing",
      "Regression Testing",
      "Software Verification & Validation",
      "Test Planning",
    ],
  },
  {
    category: "Embedded Systems & IoT",
    skills: [
      "ESP32",
      "FreeRTOS",
      "Sensor Integration",
      "Embedded Programming",
      "IoT Communication",
      "Real-Time Systems",
    ],
  },
  {
    category: "Other Technical Areas",
    skills: [
      "Linux",
      "Computer Networks",
      "Technical Support",
      "Cybersecurity Fundamentals",
      "Machine Learning Fundamentals",
    ],
  },
];

/* ── Services ──────────────────────────────────────────────────────────── */

export interface Service {
  /** Key mapped to a Lucide icon in src/components/Services.tsx */
  icon: string;
  title: string;
  description: string;
  benefit: string;
}

export const services: Service[] = [
  {
    icon: "smartphone",
    title: "Custom Mobile Application Development",
    description: "Mobile apps designed around your product idea, users and business workflow.",
    benefit: "A product your customers can use anywhere, on both major platforms.",
  },
  {
    icon: "layers",
    title: "Flutter Application Development",
    description: "Cross-platform Flutter apps with clean architecture and maintainable state management.",
    benefit: "One codebase for Android and iOS — faster delivery, lower maintenance cost.",
  },
  {
    icon: "server",
    title: "Backend & REST API Development",
    description: "Secure, documented REST APIs and backend services with Node.js, Django or Flask.",
    benefit: "A reliable foundation that your app, website and future clients can build on.",
  },
  {
    icon: "globe",
    title: "Full-Stack Web Applications",
    description: "Complete web platforms — frontend, backend, database and authentication together.",
    benefit: "One accountable engineer for the whole system, not fragmented hand-offs.",
  },
  {
    icon: "dashboard",
    title: "Admin Dashboards",
    description: "Dashboards to manage users, content, orders and operations with role-based access.",
    benefit: "Your team controls the product without touching code or the database directly.",
  },
  {
    icon: "database",
    title: "Database Design & Integration",
    description: "Schema design and integration for MongoDB, PostgreSQL, MySQL, SQLite or Firestore.",
    benefit: "Data structured correctly from day one, so features stay fast and consistent.",
  },
  {
    icon: "wrench",
    title: "Existing Application Maintenance",
    description: "Ongoing fixes, updates and small features for applications already in production.",
    benefit: "Your product keeps working and improving without hiring a full-time team.",
  },
  {
    icon: "zap",
    title: "Bug Fixing & Performance Improvements",
    description: "Systematic debugging, root-cause analysis and performance optimisation.",
    benefit: "Fewer crashes and a faster experience that keeps users from leaving.",
  },
  {
    icon: "cpu",
    title: "IoT Software Integration",
    description: "Connecting sensors and embedded devices (ESP32/FreeRTOS) to apps, APIs and dashboards.",
    benefit: "Real-world data flowing into software your team can actually act on.",
  },
  {
    icon: "lightbulb",
    title: "Technical Software Consulting",
    description: "Architecture reviews, technology choices and honest feasibility assessment.",
    benefit: "Clear technical decisions before you spend money building the wrong thing.",
  },
];

/* ── Experience ────────────────────────────────────────────────────────── */

export interface ExperienceItem {
  role: string;
  organisation: string;
  period: string;
  description: string;
  highlights: string[];
  achievement?: string;
}

export interface ExperienceGroup {
  group: string;
  items: ExperienceItem[];
}

export const experienceGroups: ExperienceGroup[] = [
  {
    group: "Professional Experience",
    items: [
      {
        role: "Flutter Mobile Application Developer",
        organisation: "Daffa",
        period: "2026 – Present",
        description:
          "Developing a cross-platform production mobile application with Flutter and Dart — application architecture, REST API integration, state management, authentication and backend services, debugging, and production release preparation including mobile publishing workflows.",
        highlights: [
          "Flutter & Dart cross-platform development",
          "REST API integration and state management",
          "Authentication and backend integration",
          "Production release preparation and publishing",
        ],
        achievement:
          "Contributed to the development and release of Daffa mobile application version 1.0.0 on Google Play and Apple's App Store.",
      },
      {
        role: "Main Tutor",
        organisation: "iSchool",
        period: "2026 – Present",
        description:
          "Teaching programming and technology to students through practical examples — explaining concepts clearly, preparing learning materials and activities, and helping students build problem-solving skills.",
        highlights: [
          "Programming instruction with practical examples",
          "Learning materials and activity preparation",
          "Student problem-solving support",
        ],
      },
    ],
  },
  {
    group: "Teaching & Leadership",
    items: [
      {
        role: "Mobile Development Team Head",
        organisation: "Google Developer Groups (GDG)",
        period: "Oct 2024 – Present",
        description:
          "Leading and coordinating mobile development learning activities in the GDG community, supporting Flutter learning sessions and sharing mobile development knowledge with other developers.",
        highlights: [
          "Coordinating mobile development activities",
          "Supporting Flutter learning sessions",
          "Mentored 20+ students",
        ],
      },
      {
        role: "Problem Solving Mentor",
        organisation: "ICPC",
        period: "Sep 2023 – Present",
        description:
          "Teaching programming problem-solving techniques, algorithms and data structures, and supporting students preparing for competitive programming.",
        highlights: [
          "Algorithms & data structures mentoring",
          "Competitive programming preparation",
          "Logical thinking and programming fundamentals",
        ],
      },
      {
        role: "Cybersecurity Core Team Member",
        organisation: "Google Developer Student Clubs (GDSC)",
        period: "Apr 2023 – Aug 2024",
        description:
          "Contributed to the GDSC cybersecurity core team activities, building foundations in cybersecurity alongside software development.",
        highlights: ["Cybersecurity fundamentals", "Community technical activities"],
      },
    ],
  },
  {
    group: "Internships & Training",
    items: [
      {
        role: "IT & Technical Support Training (120 hours)",
        organisation: "NTI",
        period: "Training",
        description:
          "Completed 120 hours of IT and technical support training covering computer hardware and software troubleshooting, operating systems, networking fundamentals, IT support concepts and technical problem diagnosis.",
        highlights: ["Hardware & software troubleshooting", "Operating systems", "Networking fundamentals"],
      },
      {
        role: "Mobile Development Using Flutter (48 hours)",
        organisation: "ITI",
        period: "Training",
        description:
          "Structured training in mobile application development with Flutter.",
        highlights: ["Flutter application development"],
      },
      {
        role: "Python Web Development (120 hours)",
        organisation: "ITI",
        period: "Training",
        description:
          "120-hour programme covering Python, client-side technologies, PostgreSQL and Django web development.",
        highlights: ["Python", "Django", "PostgreSQL", "Client-side technologies"],
      },
      {
        role: "Flutter Course & Learning Activities",
        organisation: "IEEE Aswan Student Branch",
        period: "Technical activity",
        description:
          "Participated in Flutter course and learning activities with the IEEE Aswan Student Branch.",
        highlights: ["Flutter learning activities"],
      },
    ],
  },
];

/* ── Projects ──────────────────────────────────────────────────────────── */

export interface ArchitectureLayer {
  layer: string;
  items: string[];
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  status: "Production" | "Completed" | "In Progress";
  featured: boolean;
  overview: string;
  problem: string;
  contribution: string;
  features: string[];
  technologies: string[];
  architecture: ArchitectureLayer[];
  /** Empty string = link hidden. Fill in when a real URL exists. */
  github: string;
  liveDemo: string;
  googlePlay: string;
  appStore: string;
}

export const projects: Project[] = [
  {
    slug: "daffa",
    name: "Daffa Mobile Application",
    category: "Production Mobile Application",
    status: "Production",
    featured: true,
    overview:
      "A production cross-platform mobile application for discovering and booking boats and water activities across Egypt — from Nile trips in Aswan and Luxor to kayaking, yacht rentals, fishing, and diving — developed with Flutter and released on both major app stores.",
    problem:
      "Booking boats and water experiences in Egypt was fragmented and offline. Daffa needed a reliable cross-platform mobile application connected to backend services so users could discover trusted providers, check real-time availability, and manage reservations from their phones.",
    contribution:
      "Flutter development as part of the Daffa team: application architecture and maintainable code, REST API integration, state management, authentication and backend integration, debugging, and preparing the production release and store publishing workflow.",
    features: [
      "Cross-platform Android & iOS application from one Flutter codebase",
      "REST API integration with backend services",
      "State management with a maintainable architecture",
      "Authentication and backend integration",
      "Production release preparation and publishing workflow",
      "Boat and water-activity discovery and booking with verified providers",
      "Real-time availability and booking management",
      "Version 1.0.0 released on Google Play and Apple's App Store",
    ],
    technologies: ["Flutter", "Dart", "REST APIs", "State Management", "Authentication"],
    architecture: [
      { layer: "Mobile App", items: ["Flutter / Dart", "State management", "Authentication"] },
      { layer: "Backend Services", items: ["REST APIs", "Backend integration"] },
      { layer: "Distribution", items: ["Google Play", "Apple App Store", "Version 1.0.0"] },
    ],
    github: "",
    liveDemo: "",
    googlePlay: "", // TODO: add the real Google Play listing URL
    appStore: "https://apps.apple.com/eg/app/daffa/id6795246005",
  },
  {
    slug: "machinify",
    name: "Machinify — Machine Failure Prediction System",
    category: "IoT / Machine Learning / Full-Stack Software System",
    status: "Completed",
    featured: true,
    overview:
      "A predictive-maintenance system that monitors industrial machines in real time and predicts possible failures — an integrated engineering project spanning hardware, embedded software, backend systems, machine learning and application development. (Graduation project; not claimed as a production deployment.)",
    problem:
      "Industrial machine failures are expensive and often unexpected. Machinify monitors machine conditions continuously so engineers can act before a failure happens, instead of reacting after downtime.",
    contribution:
      "Worked across the full system: ESP32/FreeRTOS embedded software and sensor integration, the machine-learning prediction pipeline, and the application layer (Flutter app, React dashboard, Node.js backend, MongoDB, FastAPI AI backend).",
    features: [
      "Real-time machine monitoring from physical sensors",
      "Machine health status classification",
      "Failure prediction and predictive-maintenance insights",
      "Remaining Useful Life (RUL) estimation",
      "Historical performance monitoring",
      "Machine management with user roles and permissions",
      "Engineer, manager and technician workflows",
    ],
    technologies: [
      "ESP32",
      "FreeRTOS",
      "Flutter",
      "React",
      "Node.js",
      "MongoDB",
      "FastAPI",
      "Python",
      "Machine Learning",
    ],
    architecture: [
      {
        layer: "Hardware Layer",
        items: ["ESP32 microcontroller", "DHT11 temperature & humidity", "DS18B20 temperature", "ADXL345 vibration", "LDR light sensor"],
      },
      {
        layer: "Real-Time Processing",
        items: ["FreeRTOS tasks: acquisition, processing, communication, logging, output", "Queues", "Semaphores", "Mutexes"],
      },
      {
        layer: "Backend & AI",
        items: ["Python machine-learning server (FastAPI)", "Machine health classification", "Failure prediction", "Remaining Useful Life (RUL) estimation", "Node.js backend", "MongoDB database"],
      },
      {
        layer: "Application Layer",
        items: ["Flutter mobile application", "React web dashboard", "Role-based workflows: engineer, manager, technician"],
      },
    ],
    github: "",
    liveDemo: "",
    googlePlay: "",
    appStore: "",
  },
  {
    slug: "task-management-system",
    name: "Task Management System",
    category: "Full-Stack Mobile Application",
    status: "Completed",
    featured: false,
    overview:
      "A task management application with a Flutter client and a Flask REST backend, including user authentication and full CRUD operations.",
    problem: "Users need a simple, reliable way to organise and track their tasks across sessions.",
    contribution: "Built the Flutter application and the Flask REST API, including authentication and CRUD endpoints.",
    features: ["User authentication", "Create, read, update and delete tasks", "REST API communication between app and backend"],
    technologies: ["Flutter", "Dart", "Flask", "Python", "REST APIs"],
    architecture: [
      { layer: "Mobile App", items: ["Flutter / Dart"] },
      { layer: "Backend", items: ["Flask REST API", "Authentication"] },
    ],
    github: "",
    liveDemo: "",
    googlePlay: "",
    appStore: "",
  },
  {
    slug: "student-management-system",
    name: "Student Management System",
    category: "Web Application",
    status: "Completed",
    featured: false,
    overview:
      "A Django web application for managing student records, with authentication, a dashboard and full CRUD operations.",
    problem: "Institutions need a central, authenticated place to manage student records instead of scattered files.",
    contribution: "Developed the Django application: data models, authentication, dashboard views and CRUD workflows.",
    features: ["Authentication", "Management dashboard", "Student record CRUD operations"],
    technologies: ["Django", "Python", "PostgreSQL"],
    architecture: [
      { layer: "Web Application", items: ["Django", "Dashboard UI"] },
      { layer: "Database", items: ["Relational database"] },
    ],
    github: "",
    liveDemo: "",
    googlePlay: "",
    appStore: "",
  },
  {
    slug: "japanese-learning-app",
    name: "Japanese Language Learning App",
    category: "Mobile Application",
    status: "Completed",
    featured: false,
    overview:
      "A Flutter application for learning Japanese, using Firebase Authentication and Cloud Firestore, with interactive quizzes.",
    problem: "Language learners need structured practice with progress tied to their own account.",
    contribution: "Built the Flutter app with Firebase Auth, Firestore data storage and quiz functionality.",
    features: ["Firebase Authentication", "Cloud Firestore data storage", "Interactive quizzes"],
    technologies: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore"],
    architecture: [
      { layer: "Mobile App", items: ["Flutter / Dart"] },
      { layer: "Cloud Backend", items: ["Firebase Authentication", "Cloud Firestore"] },
    ],
    github: "",
    liveDemo: "",
    googlePlay: "",
    appStore: "",
  },
  {
    slug: "news-app",
    name: "News App",
    category: "Mobile Application",
    status: "Completed",
    featured: false,
    overview:
      "A Flutter news application consuming a REST API, with BLoC state management structuring the app's data flow.",
    problem: "Readers want up-to-date news presented cleanly, with predictable loading and error states.",
    contribution: "Implemented the Flutter client, REST API integration and BLoC-based state management.",
    features: ["Live news from a REST API", "BLoC state management", "Clean article browsing experience"],
    technologies: ["Flutter", "Dart", "BLoC", "REST APIs"],
    architecture: [
      { layer: "Mobile App", items: ["Flutter / Dart", "BLoC"] },
      { layer: "External Service", items: ["News REST API"] },
    ],
    github: "",
    liveDemo: "",
    googlePlay: "",
    appStore: "",
  },
  {
    slug: "fruit-ordering-app",
    name: "Fruit Ordering App",
    category: "Mobile E-Commerce Application",
    status: "Completed",
    featured: false,
    overview:
      "A Flutter e-commerce application for ordering fruit, backed by Firebase services.",
    problem: "Customers need a simple mobile ordering experience for fresh produce.",
    contribution: "Developed the Flutter shopping experience and Firebase integration.",
    features: ["Product browsing and ordering flow", "Firebase-backed data", "Mobile-first shopping experience"],
    technologies: ["Flutter", "Dart", "Firebase"],
    architecture: [
      { layer: "Mobile App", items: ["Flutter / Dart"] },
      { layer: "Cloud Backend", items: ["Firebase"] },
    ],
    github: "",
    liveDemo: "",
    googlePlay: "",
    appStore: "",
  },
];

/* ── Education & achievements ──────────────────────────────────────────── */

export interface Education {
  degree: string;
  department: string;
  institution: string;
  period: string;
  gpa: string;
}

export const education: Education = {
  degree: "Bachelor of Software Engineering",
  department: "Software Engineering Department",
  institution: "Arab Academy for Science, Technology and Maritime Transport (AAST)",
  period: "2022 – 2026",
  gpa: "3.74 / 4.00",
};

export interface Achievement {
  title: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    title: "ECPC Finalist — qualified three times",
    description:
      "Qualified for the Egyptian Collegiate Programming Contest (ECPC) finals three times through competitive programming in algorithms and data structures.",
  },
  {
    title: "Production app release — Daffa v1.0.0",
    description:
      "Contributed to a Flutter application released on both Google Play and Apple's App Store.",
  },
  {
    title: "GDG Mobile Development Team Head",
    description:
      "Leading mobile development learning activities in the Google Developer Groups community, mentoring 20+ students.",
  },
  {
    title: "Professional technical training",
    description:
      "NTI IT & Technical Support (120 hours), ITI Mobile Development using Flutter (48 hours), and ITI Python Web Development (120 hours), plus IEEE Aswan Student Branch Flutter activities.",
  },
];
