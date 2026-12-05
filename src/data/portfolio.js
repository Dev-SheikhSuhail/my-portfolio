import imgTathria from '../assets/Tathria_LMS.jpeg';
import imgPoets from '../assets/Image 2026-02-15 at 3.46.44 PM.jpeg';
import imgSwiggy from '../assets/Swiggy-Screenshot.png';
import imgCrime from '../assets/crs.jpg';
import imgGrocery from '../assets/GroceryBud.png';
import imgLanding from '../assets/HealthyRest.png';
import imgFoodStore from '../assets/fs_sc.jpg';
import imgZeamcart from '../assets/zc_store.jpg';
import imgStudent from '../assets/to-do-list.jpg';
import imgTailor from '../assets/online_tailor.jpg';
import imgErp from '../assets/erp_core.jpg';
import imgDeeniRahbar from '../assets/deeni-rahbar.jpg';
import imgCleaningCare from '../assets/cleaning-care.png';

export const portfolioData = {
  personal: {
    name: 'Suhail Ahmad',
    title: 'Software Engineer (Frontend)',
    email: 'dev.sheikhsuhail@gmail.com',
    phone: '+918493950819',
    whatsapp: '+918493950819',
    github: 'https://github.com/Dev-SheikhSuhail',
    linkedin: 'https://www.linkedin.com/in/Suhail8493',
    facebook: 'https://facebook.com/Suhail8493',
    location: 'Pampore, Srinagar, J & K, India',
    locationLink: 'https://maps.app.goo.gl/KNKufwtFkPbfbv4P8',
    web3formsKey: '09f03311-4316-4aff-82f7-2a239a539f5d',
  },

  about: {
    summary:
      'Results-driven Frontend Engineer specializing in building responsive, user-friendly web applications. Enthusiastic about advancing skills in AI/ML to solve complex, data-driven problems and drive innovative solutions.',
  },

  skills: {
    base: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
    frameworks: ['ReactJS', 'React Native', 'Next.js'],
    stateManagement: ['React Query'],
    styling: [
      'Bootstrap',
      'Tailwind CSS',
      'Chakra UI',
      'Mantine UI',
      'NativeWind',
    ],
    database: ['MongoDB'],
    tools: ['Git/GitHub', 'Linear', 'Slack'],
    backend: ['Python'],
    aiml: ['AI Tools'],
    builder: ['WordPress'],
    others: ['MS Office Suite', 'Google Workspace', 'Remote Support Tools'],
  },

  experience: [
    {
      company: 'iDigitify',
      role: 'Frontend Engineer',
      duration: 'Sep 2023 – Present',
      location: 'Remote',
      responsibilities: [
        'Collaborate with the development team to design and implement user-friendly web applications and interfaces using HTML, CSS, JavaScript, and TypeScript.',
        'Develop and maintain web applications using ReactJS, ensuring optimal performance and user experience across various devices.',
        'Apply styling libraries such as Bootstrap, Tailwind CSS, and Chakra UI to create visually appealing and responsive designs.',
        'Contributed to team discussions on functionality improvements, leading to enhanced client satisfaction.',
        'Actively participate in team discussions, project planning, and ongoing training sessions to stay updated with the latest frontend technologies and best practices.',
      ],
    },
    {
      company: 'iDigitify – Classes',
      role: 'Frontend Development Trainer',
      duration: 'July 2024 – Present',
      location: 'Khrew, Pampore',
      responsibilities: [
        'Design and deliver a structured curriculum that introduces programming fundamentals and modern frontend development practices.',
        'Conduct engaging and interactive sessions on web development technologies, including HTML, CSS, and JavaScript, tailored for students.',
        "Foster a hands-on learning environment through real-world project assignments and coding exercises to build students' practical skills.",
        'Evaluate student progress and provide feedback to enhance their coding abilities and problem-solving skills.',
      ],
    },
  ],

  projects: [
    {
      name: 'Cleaning Care - B2B Web Platform',
      company: 'iDigitify',
      description:
        'An official B2B web platform for Cleaning Care Trading Co., a Riyadh-based wholesale distributor of industrial cleaning, hygiene, safety, and facility supplies, serving businesses across Saudi Arabia.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      image: imgCleaningCare,
      link: 'https://cleaningcaretradingco.com/',
      githubLink: 'https://github.com/UmmarHamid/cleaning-care-ksa',
    },
    {
      name: 'Deeni-Rahbar',
      company: 'iDigitify',
      description:
        'Deeni Rahbar is a mobile-first Islamic utility app built with Expo and React Native. The goal is to grow the product gradually as a modular app, where each Islamic utility such as Qasr Prayer, Zakaat, Waraasat(Inheritance), etc. can be developed, tested, and maintained independently.',
      technologies: ['React Native', 'TypeScript', 'Nativewind'],
      image: imgDeeniRahbar,
      link: '#',
      githubLink: 'https://github.com/UmmarHamid/deeni-rahbar',
    },
    {
      name: 'Tathria Admin Panel',
      company: 'iDigitify',
      description:
        'An Admin Panel for a Learning Management System(LMS), utilized ReactJS, TypeScript, and Chakra UI for building interactive and responsive components.',
      technologies: ['ReactJS', 'TypeScript', 'Chakra UI'],
      image: imgTathria,
      link: '#',
      githubLink: 'https://github.com/tathria/tathria-admin',
    },
    {
      name: 'ERP - Core Software',
      company: 'iDigitify',
      description:
        'A scalable Enterprise Resource Planning (ERP) system built to streamline complex business operations. Engineered with a component-driven React architecture and strict type safety, the frontend seamlessly integrates with a robust .NET backend to process live REST API data and manage dynamic inventory modules.',
      technologies: ['ReactJS', 'TypeScript', 'Mantine UI', 'REST APIs'],
      image: imgErp,
      link: '#',
      githubLink: 'https://github.com/wurkloophq/erp-core',
    },
    {
      name: 'KF Villa - Swiggy Clone',
      company: 'iDigitify',
      description:
        'A Swiggy-inspired food delivery app built with ReactJS & Tailwind CSS, featuring component-based architecture and API integration. It showcases real-world menu data with a user-friendly interface.',
      technologies: ['ReactJS', 'JavaScript', 'Tailwind CSS'],
      image: imgSwiggy,
      link: '#',
      githubLink: 'https://github.com/Dev-SheikhSuhail/swiggy-clone',
    },
    {
      name: 'Online Tailor Kashmir',
      company: 'iDigitify',
      description:
        'A custom tailoring website that makes ordering personalized Kashmiri Pherans and suits easy. Designed for a smooth user experience, it combines a traditional online store with a custom measurement submission system, complete with technical guides and illustrations so customers can confidently get the perfect fit from home.',
      technologies: ['WordPress', 'Elementor', 'Custom CSS & PHP'],
      image: imgTailor,
      link: 'https://onlinetailorkmr.com/',
      githubLink: '#',
    },
    {
      name: 'Poets of Paradise',
      company: 'iDigitify',
      description:
        'A platform featuring poetry books by various authors, using ReactJS, TypeScript, Chakra UI, and NextJS.',
      technologies: ['ReactJS', 'TypeScript', 'NextJS'],
      image: imgPoets,
      link: '#',
      githubLink: '#',
    },
    {
      name: 'ZeamCart - eCommerce Web App',
      company: 'iDigitify',
      description:
        'A mobile-first eCommerce website engineered to deliver a seamless, native-app-like shopping experience. Designed with a focus on mobile usability, featuring an intuitive bottom navigation interface and Progressive Web App (PWA) capabilities for direct home screen installation and offline accessibility.',
      technologies: ['WordPress', 'Elementor', 'WooCommerce'],
      image: imgZeamcart,
      link: 'https://lightcoral-snake-876998.hostingersite.com/?LSCWP_CTRL=before_optm&nocache=1767321298458',
      githubLink: '#',
    },
    {
      name: 'Student To-Do List App',
      company: 'iDigitify',
      description:
        'A responsive, interactive task management tool with filtering and local storage persistence.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      image: imgStudent,
      link: '#',
      githubLink: 'https://github.com/Dev-SheikhSuhail/to-do-list-application',
    },
    {
      name: 'Online Crime Reporting System',
      company: 'iDigitify',
      description:
        'A comprehensive web-based application developed to address the inefficiencies in traditional crime reporting methods by harnessing the power of modern technologies. It has been developed to override the problems prevailing in the practicing manual system. The main aim for this project is to provide all crime management solutions which are easily accessible by everyone.',
      technologies: ['HTML', 'PHP', 'JavaScript', 'Bootstrap'],
      image: imgCrime,
      link: '#',
      githubLink: 'https://github.com/Dev-SheikhSuhail/CrimeReportingSystem',
    },
    {
      name: 'Grocery Bud',
      company: 'iDigitify',
      description: 'A tool to keep record of our daily grocery items',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      image: imgGrocery,
      link: '#',
      githubLink: 'https://github.com/Dev-SheikhSuhail/grocery-list',
    },
    {
      name: 'Food Store - Clone',
      company: 'iDigitify',
      description:
        'A modern, fully responsive single-page restaurant and food delivery website. This project is a static front-end clone that showcases a clean interface, accessible design heavily optimized for both mobile and desktop screens. ',
      technologies: ['HTML', 'CSS'],
      image: imgFoodStore,
      link: 'https://idigitify-fstore.netlify.app/',
      githubLink: 'https://github.com/Dev-SheikhSuhail/food-store',
    },
    {
      name: 'Landing Page',
      company: 'iDigitify',
      description:
        'A responsive static website for a fictional healthy restaurant, built using HTML and CSS during an internship. It includes sections like hero banner, services, menu, and newsletter, showcasing clean design, layout, and responsiveness without JavaScript.',
      technologies: ['HTML', 'CSS'],
      image: imgLanding,
      link: 'https://hl-restaurant.netlify.app/',
      githubLink: 'https://github.com/Dev-SheikhSuhail/healthy-restaurant',
    },
  ],

  education: [
    {
      institution:
        'National Institute of Electronics & Information Technology (NIELIT)',
      location: 'Srinagar',
      degree: 'Masters of Computer Applications (MCA)',
      duration: 'Nov 2021 – Sep 2024',
      grade: 'CGPA: 6.0',
    },
    {
      institution: 'University of Kashmir',
      location: 'Srinagar',
      degree: 'Bachelor of Computer Applications (BCA)',
      duration: 'May 2017 – Apr 2021',
      grade: 'CGPA: 7.56',
    },
  ],

  languages: ['English', 'Urdu', 'Kashmiri'],
};
