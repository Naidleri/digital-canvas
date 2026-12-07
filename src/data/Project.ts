import type { Project } from '../models/Project';
import comparative from '../assets/comparative.png';
import majadigi from '../assets/majadigi.png';
import majadigiScreen1 from '../assets/Majadigi/1.jpeg';
import majadigiScreen2 from '../assets/Majadigi/2.jpeg';
import majadigiScreen3 from '../assets/Majadigi/3.jpeg';
import majadigiScreen4 from '../assets/Majadigi/4.jpeg';
import cashier from '../assets/cashier.png';
import bizzatrip from '../assets/bizzatrip.png';
import emosque from '../assets/emosque.png';
import siop from '../assets/siop.jpg';
import dbklik from '../assets/dbklik.PNG?url';
import dbklikScreen0 from '../assets/dbklik/0.PNG?url';
import dbklikScreen1 from '../assets/dbklik/1.PNG?url';
import dbklikScreen2 from '../assets/dbklik/2.PNG?url';
import comparativeScreen1 from '../assets/comparaitive/1.png';
import comparativeScreen2 from '../assets/comparaitive/2.png';
import comparativeScreen3 from '../assets/comparaitive/3.png';
import comparativeScreen4 from '../assets/comparaitive/4.png';
import bizzatripScreen1 from '../assets/bizzatrip/1.png';
import bizzatripScreen2 from '../assets/bizzatrip/2.png';
import bizzatripScreen3 from '../assets/bizzatrip/3.png';
import bizzatripScreen4 from '../assets/bizzatrip/4.png';
import bizzatripScreen5 from '../assets/bizzatrip/5.png';
import cashierScreen1 from '../assets/cashier/1.png';
import cashierScreen2 from '../assets/cashier/2.png';
import cashierScreen3 from '../assets/cashier/3.png';
import cashierScreen4 from '../assets/cashier/4.png';
import emosqueScreen1 from '../assets/emosque/1.png';
import emosqueScreen2 from '../assets/emosque/2.png';
import emosqueScreen3 from '../assets/emosque/3.png';
import emosqueScreen5 from '../assets/emosque/5.png';
import emosqueScreen6 from '../assets/emosque/6.png';
import emosqueScreen7 from '../assets/emosque/7.png';
import emosqueScreen8 from '../assets/emosque/8.png';
import siopScreen1 from '../assets/siop/1.png';
import siopScreen2 from '../assets/siop/2.png';
import siopScreen3 from '../assets/siop/3.png';
import siopScreen4 from '../assets/siop/4.png';
import siopScreen5 from '../assets/siop/5.png';

  export const projects: Project[] = [
  {
    id: '7',
    purpose: ['Internship', 'Fullstack Developer'],
    name: 'DBKlik',
    description: 'Elektronic Ecommerce platform for selling products online .',
    techStack: ['Laravel', 'PHP', 'MySQL', 'Flutter', 'Postman', 'Lottie'],
    link: 'https://dbklik.co.id/',
    overview: 'DBKlik is an electronic e-commerce platform that enables users to buy and sell products online. The platform provides a seamless shopping experience, allowing users to browse products, make purchases, and manage their orders efficiently. It also offers sellers a convenient way to list their products and reach a wider audience.',
    role: 'Fullstack Developer',
    projectYear: 2025,
    whatIDo: [
      'Maintained and enhanced an existing Laravel-based e-commerce platform by developing backend business logic, database migrations, and checkout functionalities.',
      'Developed a pre-order management system supporting configurable down payments, remaining balance calculations, and two-stage payment processing through Laravel services and Eloquent models.',
      'Extended invoice generation to support down payment and final payment stages, including dynamic invoice amounts, payment labels, and PDF generation.',
      'Implemented an external Omnichat API integration using a dedicated Laravel service layer with centralized HTTP handling, endpoint configuration, and error management.',
      'Improved checkout functionality by implementing local pickup workflows and automatic warehouse selection based on cart data.',
      'Integrated Laravel backend services with a Flutter mobile application and improved JSON deserialization and Provider-based checkout state management. '
    ],
    gallery: [dbklikScreen0, dbklikScreen1, dbklikScreen2],
    color: '#6366f1',
    image: dbklik,
    createdAt: new Date('2025-07-02'),
    updatedAt: new Date('2025-07-02'),
  },
  {
    id: '2',
    purpose: ['Internship', 'Mobile Developer'],
    name: 'Majadigi',
    description: 'System Information for Jawa Timur',
    techStack: ['Dart', 'Flutter', 'Postman', 'Lottie'],
    link: 'https://play.google.com/store/apps/details?id=id.go.jatimprov.portal&pcampaignid=web_share',
    overview: 'Majadigi is a mobile application that provides information about the province of East Java, Indonesia. The app offers users access to various services, news, and updates related to the region, helping residents and visitors stay informed about local events, government initiatives, and community resources.',
    role: 'Mobile Developer',
    projectYear: 2025,
    whatIDo: [
      'Developed and maintained Flutter applications using Provider-based state management and modular widget architecture.',
      'Rebuilt the application\'s Profile V2 module by developing reusable UI components and multiple profile subpages.',
      'Implemented an external healthcare system integration for RSUD Dr. Soetomo, including patient registration, online registration, and room availability modules.',
      'Developed dedicated Provider-based API communication and state management for external healthcare services.',
      'Integrated multilingual localization supporting Indonesian, English, and Osing languages.',
      'Collaborated with cross-functional teams to implement, integrate, and refine mobile application features.'
    ],
    gallery: [
      majadigiScreen1,
      majadigiScreen2,
      majadigiScreen3,
      majadigiScreen4,
    ],
    color: '#06b6d4',
    image: majadigi,
    createdAt: new Date('2025-08-23'),
    updatedAt: new Date('2025-08-25'),
  },
  {
    id: '1',
    purpose : ['freelance' , 'research', 'Web Developer'],
    name: 'Comparative',
    description: 'AI-guided support for composing, revising, and evaluating written work.',
    overview: 'How might we help learners improve their writing skills without relying on generic AI-generated content? This platform provides AI-guided support for composing, revising, and evaluating written work, enabling students to learn through feedback, iteration, and self-assessment.',
    role: 'Frontend',
    projectYear: 2025,
    whatIDo: [
      'AI-Powered Writing Evaluation Engine (OpenAI GPT-4.1 Integration)',
      'Text Diff & Submission Progress Tracker',
      'Role-Based Admin Dashboard with Writing Analytics',
      'Profile Management with Avatar Upload & Password Change',
    ],
    gallery: [
      comparativeScreen1,
      comparativeScreen2,
      comparativeScreen3,
      comparativeScreen4,
    ],
    techStack: ['PHP (Laravel)'],
    link: 'https://comp.tsd.engineer/',
    linkLabel: 'Publication link',
    color: '#8b5cf6',
    image: comparative,
    createdAt: new Date('2025-08-23'),
    updatedAt: new Date('2025-08-25'),
  },
  {
    id: '3',
    purpose: ['Freelance', 'Web Developer'],
    name: 'Cashier Dekstop App',
    description: 'A desktop point-of-sale and inventory management system for daily retail operations.',
    overview: 'A point-of-sale (POS) and inventory management system developed using Electron, React, Express, and SQLite to support daily retail operations through a unified desktop platform. The system streamlines sales transactions, product tracking, and inventory management while providing real-time stock visibility and accurate record keeping. By digitizing operational workflows, it helps businesses improve efficiency, reduce manual errors, and maintain better control over product availability and sales performance.',
    role: 'Frontend',
    projectYear: 2025,
    whatIDo: [
      'Built a point-of-sale desktop app using Electron and React.',
      'Designed APIs with Express.js and SQLite for data management.',
      'Used Tailwind CSS and Webpack to build the user interface.',
    ],
    gallery: [
      cashierScreen1,
      cashierScreen2,
      cashierScreen3,
      cashierScreen4,
    ],
    techStack: ['React', 'Express.js', 'JavaScript'],
    link: 'https://github.com/adyfp24/cashier-electron-app.git',
    color: '#22d3ee',
    image: cashier,
    createdAt: new Date('2025-08-23'),
    updatedAt: new Date('2025-08-25'),
  },
  {
    id: '4',
    purpose: ['apprenticeship', 'Mobile Developer'],
    name: 'BizzaTrip',
    description: 'A trip-planning app that automatically optimizes day-trip itineraries around travelers’ preferences.',
    overview: 'BizzaTrip helps travelers plan efficient day trips using personalized itineraries, real-time information, and local insights. The project explored how an app could automatically optimize routes and activities to make each trip smoother and easier to manage.',
    role: 'Project Lead & Mobile Developer',
    projectYear: 2023,
    whatIDo: [
      'Led the end-to-end Maps → Create Plan → Edit Plan flow, the app’s most complex feature.',
      'Integrated the Google Places API to retrieve destination ratings, opening hours, and coordinates in real time.',
      'Enforced selected-region boundaries for both map taps and camera movement.',
      'Implemented change detection in Edit Trip to compare the initial and current plans and enable saving only when needed.',
      'Used Kotlin coroutines with separate IO and Main dispatchers for asynchronous operations.',
      'Implemented JWT authentication, storing tokens in DataStore and attaching them to requests through an interceptor.',
      'Applied MVVM and the Repository pattern to separate presentation and data responsibilities.',
    ],
    techStack: ['Kotlin', 'Android', 'Google Maps Platform'],
    link: 'https://github.com/Day-Trips-Optimization-C242-DT01/daytrip-bizzagi-android',
    linkLabel: 'Publication link',
    gallery: [
      bizzatripScreen1,
      bizzatripScreen2,
      bizzatripScreen3,
      bizzatripScreen4,
      bizzatripScreen5,
    ],
    color: '#2d6cc4',
    image: bizzatrip,
    createdAt: new Date('2025-08-23'),
    updatedAt: new Date('2025-08-25'),
  },
  {
    id: '5',
    purpose: ['Academic Project', 'Mobile Developer'],
    name: 'Emosque',
    description: 'A mosque management platform that brings administrative and operational activities into one centralized digital system.',
    overview: 'A mosque management platform designed to simplify administrative and operational activities through a centralized digital system. By replacing manual paper-based processes, the platform improves communication, reduces information inconsistencies, and enables mosque administrators to manage announcements, finances, events, and organizational data more efficiently.',
    role: 'Lead Mobile Developer',
    projectYear: 2024,
    whatIDo: [
      'Led a team of mobile developers in designing and building the application.',
      'Developed the Flutter mobile app and implemented state management with Provider.',
      'Collaborated with backend developers and UI/UX designers to deliver the project.',
    ],
    gallery: [
      emosqueScreen1,
      emosqueScreen2,
      emosqueScreen3,
      emosqueScreen5,
      emosqueScreen6,
      emosqueScreen7,
      emosqueScreen8,
    ],
    techStack: ['Flutter', 'Dart', 'Figma'],
    link: 'https://github.com/Naidleri/emosque_mobile.git',
    color: '#42db4f',
    image: emosque,
    createdAt: new Date('2025-08-25'),
    updatedAt: new Date('2025-08-25'),
  },
  {
    id: '6',
    purpose: ['Academic Project', 'Mobile Developer'],
    name: 'SIOP',
    detailTitle: 'SIOP (Automated Irrigation and Monitoring System)',
    description: 'A smart agriculture management platform for balsa plantations, combining digital monitoring with automated irrigation management.',
    overview: 'A smart agriculture management platform designed to optimize balsa plantation operations through digital monitoring and automated irrigation management. By replacing manual tracking and scheduling processes, the system improves resource efficiency, reduces operational costs, and enables plantation owners to make timely decisions through real-time notifications and centralized management tools.',
    role: 'Mobile Developer & IoT Developer',
    projectYear: 2024,
    whatIDo: [
      'Developed the SIOP system, integrating IoT for automatic irrigation and crop monitoring.',
      'Designed and implemented the Flutter mobile application with Provider state management.',
      'Programmed and configured IoT devices to monitor soil moisture and temperature and automate irrigation.',
      'Followed the Software Development Life Cycle using the Agile Scrum methodology.',
    ],
    techStack: ['Flutter', 'Firebase', 'Arduino', 'ESP32'],
    link: 'https://github.com/Naidleri/siop_ppl_agro.git',
    gallery: [
      siopScreen1,
      siopScreen2,
      siopScreen3,
      siopScreen4,
      siopScreen5,
    ],
    color: '#d69e45',
    image: siop,
    createdAt: new Date('2025-08-25'),
    updatedAt: new Date('2025-08-25'),
  },
];