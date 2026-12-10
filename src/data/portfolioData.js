export const profileData = {
  name: 'Disha Shrivastava',
  initials: 'DS',
  role: 'Frontend Developer & UI/UX Designer',
  headlineLead: 'Designing thoughtful experiences.',
  headlineAccent: 'Building them with code.',
  introduction:
    "I'm an IT Engineering student passionate about frontend development, UI/UX design and building useful digital products.",
  location: 'Indore, India',
  resumePath: '/resume/Disha_Shrivastava_Resume_Latest.pdf',
  resumeFilename: 'Disha_Shrivastava_Resume.pdf',
  email: 'shrivastavadisha26@gmail.com',
  githubUrl: 'https://github.com/Disha-shrivastava26',
  linkedinUrl: 'https://www.linkedin.com/in/disha-shrivastava-21a697274',
};

export const navLinks = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const aboutData = {
  paragraphs: [
    'I am pursuing an Integrated B.Tech + M.Tech in Information Technology at the International Institute of Professional Studies (IIPS), DAVV in Indore, with expected graduation in 2028.',
    'My work sits at the intersection of frontend engineering, product design, and full-stack development — turning complex multi-role workflows into clean, accessible interfaces built with semantic HTML, modern CSS, and React.',
  ],
  highlights: [
    {
      label: 'Degree Program',
      value: 'Integrated B.Tech + M.Tech in IT',
      detail: 'International Institute of Professional Studies, DAVV',
      span: true,
    },
    {
      label: 'Current CGPA',
      value: '8.64',
      detail: 'Academic standing',
      span: false,
    },
    {
      label: 'Expected Graduation',
      value: '2028',
      detail: 'Indore, Madhya Pradesh',
      span: false,
    },
    {
      label: 'Core Focus Areas',
      value: 'Frontend · Product Design · Full-Stack',
      detail: 'Building responsive, user-centered digital products',
      span: true,
    },
  ],
};

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Grid', 'Flexbox'],
  },
  {
    id: 'design',
    title: 'Design',
    icon: 'PenTool',
    items: ['Figma', 'Wireframing', 'Prototyping', 'User Flows', 'Responsive Design'],
  },
  {
    id: 'languages',
    title: 'Languages',
    icon: 'Code2',
    items: ['C++', 'C', 'Java'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Stitch AI'],
  },
  {
    id: 'core',
    title: 'Core',
    icon: 'Cpu',
    items: ['OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
];

export const experienceData = {
  id: 'visiting-faculty-iips',
  title: 'Visiting Faculty Management Application – IIPS',
  role: 'UI/UX Designer',
  organization: 'International Institute of Professional Studies (IIPS), DAVV',
  tools: ['Figma', 'Stitch AI', 'User Flows', 'Wireframing'],
  metrics: [
    {
      value: '55+ Pages',
      label: 'Independently designed end-to-end using Figma and Stitch AI',
    },
    {
      value: '4 User Roles',
      label: 'Dedicated modules for Admin, Super Admin, PI, and Visiting Faculty',
    },
    {
      value: '160+ Faculty',
      label: 'User journeys and operational workflows mapped across campus',
    },
    {
      value: 'Cross-Functional',
      label: 'Collaborated closely with frontend and backend developers',
    },
  ],
  caseStudy: {
    subtitle:
      'Designing a unified, role-based web application for managing visiting faculty workflows across IIPS, DAVV.',
    problemStatement:
      'Managing visiting faculty onboarding, scheduling, documentation, and multi-level institutional reviews across 160+ faculty members involved fragmented coordination among different administrative stakeholders. Without a dedicated, role-aware digital system, each user group lacked tailored views and clear task handoffs.',
    userRoles: [
      {
        role: 'Super Admin',
        summary:
          'Institutional oversight across departments, global configuration, role permissions, and top-level approvals.',
      },
      {
        role: 'Admin',
        summary:
          'Day-to-day faculty record administration, onboarding coordination, document verification, and schedule management.',
      },
      {
        role: 'Principal Investigator (PI)',
        summary:
          'Departmental or project-level review, faculty assignment oversight, and stage-specific status tracking.',
      },
      {
        role: 'Visiting Faculty',
        summary:
          'Self-service portal to submit profile details, upload required records, track review status, and manage session schedules.',
      },
    ],
    designProcess: [
      {
        step: '01',
        title: 'Workflow Mapping',
        detail:
          'Mapped user journeys and operational touchpoints for 160+ visiting faculty members and institutional staff.',
      },
      {
        step: '02',
        title: 'Role Architecture',
        detail:
          'Separated capabilities cleanly into four distinct modules: Super Admin, Admin, PI, and Visiting Faculty.',
      },
      {
        step: '03',
        title: 'Wireframing & Exploration',
        detail:
          'Structured multi-step forms, dashboards, and status tables using low-fidelity layouts and Stitch AI.',
      },
      {
        step: '04',
        title: 'High-Fidelity System (55+ Pages)',
        detail:
          'Independently designed 55+ interconnected screens in Figma with consistent patterns and component states.',
      },
      {
        step: '05',
        title: 'Engineering Collaboration',
        detail:
          'Worked alongside frontend and backend developers to align UI states, edge cases, and role permissions.',
      },
    ],
    userFlows: [
      {
        role: 'Visiting Faculty',
        nodes: ['Account Onboarding', 'Profile & Document Submission', 'Submission Review Status', 'Schedule View'],
      },
      {
        role: 'PI',
        nodes: ['Department Dashboard', 'Faculty Allocation', 'Verification Checkpoint', 'Status Escalation'],
      },
      {
        role: 'Admin',
        nodes: ['Faculty Directory (160+)', 'Record Verification', 'Module Coordination', 'Report Tracking'],
      },
      {
        role: 'Super Admin',
        nodes: ['System Overview', 'Role & Access Control', 'Final Institutional Sign-off', 'Audit Views'],
      },
    ],
    finalScreens: [
      {
        title: '01 · Visiting Faculty Dashboard',
        caption:
          'Faculty Portal showing allocated subjects, theory/practical type tags, quick attendance actions, and schedule PDF download.',
        src: '/images/vf-dashboard.png',
        alt: 'Unified Visiting Faculty Management Faculty Portal dashboard showing allocated subjects and attendance actions',
        width: 858,
        height: 745,
      },
      {
        title: '02 · Admin / Program Incharge Dashboard',
        caption:
          'Program Incharge & Admin portal featuring pending faculty registration approvals, UVFIN tracking, subject allocation, and bill generation.',
        src: '/images/vf-admin-dashboard.png',
        alt: 'Unified Visiting Faculty Management Program Incharge Administrator dashboard showing faculty registration approvals',
        width: 774,
        height: 620,
      },
      {
        title: '03 · Portal Home Page',
        caption:
          'Entry landing page for the Unified Visiting Faculty Management ecosystem at IIPS, DAVV.',
        src: '/images/vf-home-page.jpg',
        alt: 'Unified Visiting Faculty Management IIPS DAVV welcome home page',
        width: 651,
        height: 632,
      },
    ],
    decisionsAndLearnings: [
      {
        title: 'Designing at 55+ Page Scale',
        body: 'Maintaining visual and structural consistency across 55+ screens required reusable layout patterns, predictable form validation states, and clear table hierarchies across all four modules.',
      },
      {
        title: 'Role Clarity Over Feature Crowding',
        body: 'Scoping views specifically to Admin, Super Admin, PI, and Visiting Faculty responsibilities kept interfaces focused and reduced cognitive load for 160+ faculty users.',
      },
      {
        title: 'Bridging Figma & Engineering',
        body: 'Pairing Stitch AI ideation with structured Figma handoffs alongside frontend and backend developers surfaced API data dependencies and edge-case states early.',
      },
    ],
  },
};

export const projectsData = [
  {
    id: 'planmydiet',
    title: 'PlanMyDiet',
    category: 'AI Meal Planning · Full-Stack',
    description: 'AI-augmented Indian meal planning application.',
    problem:
      'Generic calorie trackers and Western diet planners rarely reflect Indian home cooking, regional meal combinations, or practical student budgets and kitchens.',
    solution:
      'Crafts personalized 7-day Indian meal plans calibrated to biometric baselines (BMI/BMR via Mifflin-St Jeor), combining an 850+ Indian dish dataset with Gemini AI curation and a deterministic fallback planner.',
    features: [
      'Multi-step biometric onboarding & caloric/macro target calibration',
      '7-day Indian meal plan generation with Ajv schema validation & offline fallback',
      'Dynamic food intake logging with live dish search & portion multipliers',
      'Empty-start grocery pantry with dynamic serving scaler (1–12 servings)',
      'Fun Corner daily nutrition wisdom & weekly feedback progression',
    ],
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite'],
    thumbnail: {
      type: 'image',
      src: '/images/planmydiet-main.png',
      alt: 'PlanMyDiet application landing and weekly meal dashboard design preview',
      width: 1292,
      height: 2961,
    },
    gallery: [
      {
        src: '/images/planmydiet-main.png',
        alt: 'PlanMyDiet main landing page and student habit tracker design',
        caption: 'Landing flow, 3-step onboarding overview, and daily meal tracking design.',
        width: 1292,
        height: 2961,
      },
      {
        src: '/images/planmydiet-recipe.png',
        alt: 'PlanMyDiet recipe detail view',
        caption: 'Recipe detail layout with ingredients, nutrition breakdown, and cooking steps.',
        width: 1296,
        height: 2709,
      },
      {
        src: '/images/planmydiet-feedback.png',
        alt: 'PlanMyDiet weekly progress and feedback page',
        caption: 'Weekly reflection and adaptive meal plan progression interface.',
        width: 1296,
        height: 2603,
      },
    ],
    githubUrl: 'https://github.com/Disha-shrivastava26/PlanMyDiet-Project-',
    liveUrl: 'https://planmydiet-web.onrender.com/',
    liveNote: null,
    hasCaseStudy: true,
  },
  {
    id: 'forkify',
    title: 'Forkify',
    category: 'Frontend · REST API',
    description: 'Recipe finder application built around external API search and persistent bookmarking.',
    purpose:
      'Enables users to search recipes via a REST API, inspect ingredient quantities and preparation details, and save favorites in the browser using Local Storage.',
    features: [
      'Asynchronous recipe search powered by an external REST API',
      'Dynamic recipe view with structured ingredient display',
      'Persistent recipe bookmarking via browser Local Storage',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'REST API', 'Local Storage'],
    thumbnail: {
      type: 'image',
      src: '/images/forkify-preview.jpg',
      alt: 'Forkify recipe finder web application interface showing search results and recipe view',
      width: 1024,
      height: 494,
    },
    githubUrl: 'https://github.com/Disha-shrivastava26/Forkify-recipeFinder',
    githubNote: null,
    liveUrl: 'https://forkify-recipefinderjs.netlify.app',
    liveNote: null,
    hasCaseStudy: false,
  },
  {
    id: 'omnifood',
    title: 'Omnifood',
    category: 'Responsive Web · Landing Page',
    description: 'Responsive food delivery landing page crafted with semantic HTML, modern layout grids, and interactive UI.',
    purpose:
      'Delivers a clean, responsive marketing and subscription landing experience across mobile, tablet, and desktop viewports.',
    features: [
      'Responsive multi-section layout built with CSS Grid and Flexbox',
      'Interactive navigation and meal plan showcase sections',
      'Semantic HTML5 structure and cross-device responsiveness',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    thumbnail: {
      type: 'image',
      src: '/images/omnifood-preview.jpg',
      alt: 'Omnifood responsive food delivery landing page hero section',
      width: 1024,
      height: 493,
    },
    githubUrl: 'https://github.com/Disha-shrivastava26/OMNIFOOD-Project',
    githubNote: null,
    liveUrl: 'https://omnifood-disha-site.netlify.app',
    liveNote: null,
    hasCaseStudy: false,
  },
];

export const achievementsData = [
  {
    index: '01',
    title: 'U&I Teaching Assistant',
    category: 'Volunteering & Mentorship',
    description: 'Supported student learning sessions and academic guidance with U&I Trust.',
  },
  {
    index: '02',
    title: 'Hackathon Experience',
    category: 'Hackathons & Prototyping',
    description:
      'Built rapid UI/UX prototypes and product pitches for collaborative challenges, including Smart India Hackathon (AI-Powered Argo Data Analyzer) and Hack Day Indore.',
  },
  {
    index: '03',
    title: 'Finalist – Power of Words, The Free Press Journal',
    category: 'Speaking & Writing',
    description: 'Finalist at Power of Words hosted by The Free Press Journal in Indore.',
  },
];
