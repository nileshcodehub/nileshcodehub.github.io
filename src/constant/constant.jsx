import profileImage from "../assets/images/profile-small.webp";
import profileImage2 from "../assets/images/profile-2.webp";
import EngageAi from "./../assets/images/projects/EngageAi.webp";
import Reblding from "./../assets/images/projects/Reblding.webp";
import Kaboodle from "./../assets/images/projects/Kaboodle.webp";
import futureagi from "./../assets/images/projects/futureagi.webp";
import miseit from "./../assets/images/projects/miseit.webp";
import Heartbeat_Design from "./../assets/images/projects/Heartbeat_Design.webp";
import PVDiagnostics from "./../assets/images/projects/PVDiagnostics.webp";
import responsive from "./../assets/images/icons/responsive.svg";
import ExtraMileAward from "./../assets/certificates/Extra_Mile_Award_Q01_2025.webp";
import UdemyWebDev from "./../assets/certificates/Web_Development_Udemy_course_compeletion_2022.webp";
import NamasteDevNodeJS from "./../assets/certificates/Nameste_dev_nodeJS_compeletion.webp";
import ScalerResponsive from "./../assets/certificates/Responsive_Web_Design_Workshop_2022.webp";
import frontEnd from "./../assets/images/icons/front-end.svg";
import backend from "./../assets/images/icons/backend.svg";
import api from "./../assets/images/icons/api.svg";
import { FaCss3, FaGitAlt, FaHtml5, FaNodeJs, FaReact } from "react-icons/fa";
import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiRedux,
  SiReacthookform,
  SiJira,
  SiLinear,
} from "react-icons/si";
import { BsGrid3X3Gap } from "react-icons/bs";
import { BiLogoJquery } from "react-icons/bi";
import { RiNextjsLine, RiNotionFill } from "react-icons/ri";
import { Blogs } from "./blogs";

const profileName = "Nilesh Kumar";
const typeWriterTexts = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Software Engineer",
  "Web Developer",
  "UI Developer / Designer",
];
const mainJobRole = "Full Stack Developer";
const description =
  "I’m a passionate and detail-oriented Front-End Developer with over 3+ years of experience building responsive, accessible, and SEO-optimized web interfaces. I specialize in modern front-end technologies including ReactJS, NextJS, NodeJS, ExpressJS and MongoDB.";
const aboutDescription = `with a passion for transforming ideas into dynamic web applications. Proficient in both front-end technologies like ReactJS and back-end frameworks such as Node.js, I focus on creating seamless user experiences. With a strong problem-solving mindset and a commitment to continuous learning, I thrive on collaboration and am always eager to tackle new challenges.`;

const personalDetail = [
  { title: "Full Name", value: "Nilesh Kumar" },
  { title: "Age", value: "27 Years" },
  { title: "Nationality", value: "Indian" },
  { title: "Languages", value: "English, Hindi" },
  { title: "Address", value: "Gurgaon, Haryana (122001)" },
  { title: "Job Type", value: "Full-Time" },
];

const profileLinks = {
  facebook: "https://www.facebook.com/nileshunique/",
  linkedin: "https://www.linkedin.com/in/nileshcodehub/",
  whatsapp: "https://wa.me/+919911148122",
  phone: "+919911148122",
  email: "nilesh.document1@gmail.com",
  github: "https://github.com/nileshcodehub",
  location: "Shanti Nagar, Gurgaon, Haryana, India",
};

const devBlogProfileLink = "https://dev.to/api/articles?username=nileshcodehub";

const services = [
  {
    color: "bg-blue-500",
    type: "image",
    icon: responsive,
    title: "Responsive Design",
    description:
      "We craft responsive, accessible, and user-friendly UIs using modern frameworks to deliver seamless, high-performance experiences across all devices, aligned with your business goals.",
  },
  {
    color: "bg-blue-500",
    type: "image",
    icon: frontEnd,
    title: "Web Development",
    description:
      "We build dynamic, responsive web apps with smooth UX, cross-browser support, API integrations, and performance optimizations to ensure top-tier functionality across all platforms.",
  },
  {
    color: "bg-blue-500",
    type: "image",
    icon: frontEnd,
    title: "Front-End Development",
    description:
      "We create engaging, fast, and accessible front-ends with modern tools and frameworks, ensuring responsive layouts, smooth navigation, and intuitive user experiences.",
  },
  {
    color: "bg-red-500",
    type: "image",
    icon: backend,
    title: "Back-End Development",
    description:
      "We develop scalable back-end systems with secure APIs, database integration, and authentication to ensure fast, reliable, and robust application performance.",
  },
  {
    color: "bg-green-400",
    type: "image",
    icon: api,
    title: "API Development",
    description:
      "We design secure, scalable APIs for seamless data exchange between systems, supporting third-party integrations and enabling consistent app performance across platforms.",
  },
];

const skills = [
  {
    name: "ReactJS",
    icon: <FaReact />,
    type: "icon",
    color: "bg-blue-500",
    rating: "4",
    link: "https://react.dev/",
  },
  {
    name: "Redux",
    icon: <SiRedux />,
    type: "icon",
    color: "bg-blue-500",
    rating: "4",
    link: "https://redux-toolkit.js.org/",
  },
  {
    name: "NextJS",
    icon: <RiNextjsLine />,
    type: "icon",
    color: "bg-blue-500",
    rating: "4",
    link: "https://nextjs.org/",
  },
  {
    name: "React-Hook-Form",
    icon: <SiReacthookform />,
    type: "icon",
    color: "bg-pink-400",
    rating: "4",
    link: "https://javascript.info/",
  },
  {
    name: "React-Query",
    icon: <BiLogoJquery />,
    type: "icon",
    color: "bg-blue-400",
    rating: "4",
    link: "https://javascript.info/",
  },
  {
    name: "React-Ag-Grid",
    icon: <BsGrid3X3Gap />,
    type: "icon",
    color: "bg-orange-400",
    rating: "4",
    link: "https://javascript.info/",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript />,
    type: "icon",
    color: "bg-yellow-400",
    rating: "4",
    link: "https://javascript.info/",
  },
  {
    name: "HTML5",
    icon: <FaHtml5 />,
    type: "icon",
    color: "bg-yellow-400",
    rating: "4",
    link: "https://www.w3schools.com/html/",
  },
  {
    name: "CSS, CSS3",
    icon: <FaCss3 />,
    type: "icon",
    color: "bg-yellow-400",
    rating: "4",
    link: "https://www.w3schools.com/css/default.asp",
  },
  {
    name: "NodeJS",
    icon: <FaNodeJs />,
    type: "icon",
    color: "bg-green-400",
    rating: "4",
    link: "https://nodejs.org/",
  },
  {
    name: "ExpressJS",
    icon: <SiExpress />,
    type: "icon",
    color: "bg-green-400",
    rating: "4",
    link: "https://expressjs.com/",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb />,
    type: "icon",
    color: "bg-green-400",
    rating: "4",
    link: "https://www.mongodb.com/",
  },
  {
    name: "Git Source Control",
    icon: <FaGitAlt />,
    type: "icon",
    color: "bg-red-500",
    rating: "4",
    link: "https://git-scm.com/",
  },
  {
    name: "Jira",
    icon: <SiJira />,
    type: "icon",
    color: "bg-blue-500",
    rating: "4",
    link: "https://www.atlassian.com/software/jira",
  },
  {
    name: "Linear",
    icon: <SiLinear />,
    type: "icon",
    color: "bg-gray-800",
    rating: "4",
    link: "https://linear.app/",
  },
  {
    name: "Notion",
    icon: <RiNotionFill />,
    type: "icon",
    color: "bg-black",
    rating: "4",
    link: "https://www.notion.com/",
  },
];

const experience = [
  {
    title: "MERN Stack Developer",
    company: "Oodles Technology",
    duration: "Since May 2022",
    description: `I'm an experienced Frontend Developer with expertise in ReactJS and a deep understanding of the latest technologies. I have practical experience working with tools and frameworks such as JavaScript, Material UI, React-Bootstrap, and Redux-Toolkit. I have made significant contributions to projects such as Heartbeat Design, Plant Tagging, ReBuilding, EngageAI and KaboodleAI by utilizing my expertise to develop innovative solutions that meet project requirements. I ensures that the frontend of the projects I works on is intuitive and user-friendly. I'm committed to enhancing my skills and knowledge by staying up-to-date with industry trends to deliver the best possible results.`,
  },
];

const education = [
  {
    title: "Bachelor of Computer Application",
    institution: "Indira Gandhi National Open University",
    duration: "July 2015 - June 2021",
    description:
      "Completed a comprehensive undergraduate program focused on computer science and applications. Gained in-depth knowledge of programming, database management, software development, and web technologies. Developed problem-solving skills and hands-on experience through academic projects and practical assignments.",
  },
];

const certificates = [
  {
    title: "Certificate of Appreciation – Extra Mile Award",
    institution: "Oodles Technology",
    duration: "Q1 2025",
    description:
      "Recognized for exceptional dedication, outstanding performance, and consistently going above and beyond in delivering high-quality results.",
    image: ExtraMileAward,
  },
  {
    title: "The Complete 2022 Web Development Bootcamp",
    institution: "Udemy",
    duration: "2022",
    description:
      "Completed comprehensive web development bootcamp covering modern web technologies, frameworks, and best practices for building full-stack applications.",
    image: UdemyWebDev,
  },
  {
    title: "Certificate of Completion – Node.js",
    institution: "Namaste Dev",
    duration: "2022",
    description:
      "Successfully completed Node.js course covering server-side JavaScript, Express.js, REST APIs, and backend development fundamentals.",
    image: NamasteDevNodeJS,
  },
  {
    title: "Responsive Web Page Design Workshop",
    institution: "Scaler Academy",
    duration: "2022",
    description:
      "Completed workshop on responsive web design principles, CSS Grid, Flexbox, and mobile-first development approaches.",
    image: ScalerResponsive,
  },
];

const portfolioItems = [
  {
    image: "",
    alt: "MenTel Telehealth Portal",
    title: "MenTel App",
    description:
      "A modern mental health telehealth portal facilitating secure, real-time communication and case management between clinicians and patients.",
    action: "See More",
    link: "",
    projectData: {
      name: "MenTel (Mental Health Portal)",
      tech: [
        "ReactJS",
        "Redux Toolkit",
        "Vite",
        "SockJS-Client",
        "StompJS (WebSockets)",
        "Recharts",
        "Tailwind CSS",
        "Geoapify API",
      ],
      description:
        "A real-time telehealth dashboard featuring secure patient-provider chat, infinite-scroll notification history, clinical charts, and a provider search filter system.",
      responsibilities: [
        "Refactored chat database queries to load active user chat histories regardless of session types.",
        "Programmed infinite-scroll pagination logic inside PatientNotificationsList to load historical alerts.",
        "Developed the sidebar filter system, resolving a critical issue where contacts like testX failed to display.",
        "Integrated the ProviderFilter layout interface to organize provider lists by specialty.",
        "Optimized notification list rendering, reducing UI freezing during batch message alerts.",
      ],
    },
  },
  {
    image: "",
    alt: "Meds15 Dashboard",
    title: "Meds15",
    description:
      "A state-of-the-art, multi-tenant Enterprise Resource Planning (ERP) platform custom-designed to modernize pharmacy operations and retail workflows.",
    action: "See More",
    link: "",
    projectData: {
      name: "Meds15 (Pharmacy ERP)",
      tech: [
        "React 19",
        "Vite",
        "Redux Toolkit",
        "RTK Query",
        "Tailwind CSS (v4)",
        "Ag-Grid",
        "React Hook Form",
        "Zod Validation",
        "React Router DOM (v7)",
      ],
      description:
        "A state-of-the-art, multi-tenant Enterprise Resource Planning (ERP) platform custom-designed to modernize pharmacy operations and retail workflows. It includes digital Point of Sale (POS), real-time inventory tracking, expiration alerts, subscription management, billing modifications, and Multi-tenant analytics.",
      responsibilities: [
        "Architected and implemented the core administrative subscription dashboard.",
        "Developed the dynamic Change Plan workflow, including the interactive ChangePlanModal for tier upgrades/downgrades.",
        "Integrated RTK Query mutations to handle auto-renewal states on the admin billing backend.",
        "Implemented client-side binary base64 decoder for downloading and viewing historical invoices.",
        "Formulated and integrated strict phone number validation rules inside TenantFormModal using Zod.",
        "Responsible for securing client-side payment workflows and implementing responsive Ag-Grid tables.",
      ],
    },
  },
  {
    image: miseit,
    alt: "MiseIt AI",
    title: "MiseIt AI",
    description:
      "An AI-powered restaurant operations and compliance management platform utilizing generative AI (Gemini) to optimize backend processes.",
    action: "See More",
    link: "https://miseit.ai/",
    projectData: {
      name: "MiseIt AI",
      tech: [
        "ReactJS",
        "Next.js",
        "Vite",
        "Tailwind CSS",
        "Redux Toolkit",
        "TanStack Query",
        "React Native",
        "TypeScript",
        "Django REST Framework",
        "PostgreSQL (Supabase)",
        "Google Gemini AI",
      ],
      description:
        "An enterprise restaurant operations and compliance management platform. Integrates Google Gemini APIs and RAG to query recipe ingredients, food prep steps, and safety guidelines from uploaded SOPs, with role-based schedules and Stripe billing.",
      responsibilities: [
        "Built the Axios Interceptor setup inside the web project for JWT token injection and silent refresh.",
        "Coded the role-based permission access controller on document edit modals to restrict SOP visibility.",
        "Optimized the React Native mobile app bundle, reducing APK size by 35% using Proguard release rules.",
        "Designed the React Native theme system and built secure JWT token refresh loops.",
        "Hardened dashboard security by introducing route guards and strict HTTP-only cookie validations.",
      ],
    },
  },
  {
    image: futureagi,
    alt: "Future AGI",
    title: "Future AGI",
    description:
      "An enterprise-grade AI Agent Evaluation and Lifecycle Management platform to test, evaluate, and trace LLM applications 10x faster.",
    action: "See More",
    link: "https://app.futureagi.com/",
    projectData: {
      name: "Future AGI",
      tech: [
        "ReactJS",
        "Next.js",
        "TypeScript",
        "MUI",
        "React Flow",
        "Ag-Grid Enterprise",
        "Monaco Editor",
        "TanStack Query",
        "Zustand",
      ],
      description:
        "An enterprise-grade AI Agent Evaluation and Lifecycle Management platform to monitor, grade, and trace multi-agent setups. Developers can trace LLM calls, run batch evaluations, construct datasets, and measure prompt efficiency in real-time.",
      responsibilities: [
        "Designed and built the feedback overlay module and feedback submission dialog on the Evaluation Playground.",
        "Programmed the 'Improve Prompt' modal logic to execute automated refinement on prompt templates.",
        "Formulated bug fixes for dataset mapping and resolved column selection overflows in metrics grids.",
        "Resolved high-frequency memory leaks associated with rendering large evaluation grids (Ag-Grid) via optimized cell renderers.",
        "Standardized error boundaries across dynamic chart sections to prevent page crashes during faulty API responses.",
      ],
    },
  },
  {
    image: Kaboodle,
    alt: "Kaboodle Dashboard",
    title: "Kaboodle",
    description:
      "An all-in-one Artificial Intelligence aggregator and services platform accessing text, image, audio, and video synthesis.",
    // action: "See More",
    // link: "https://www.kaboodleai.com",
    projectData: {
      name: "Kaboodle AI Portal",
      tech: [
        "ReactJS",
        "Redux Toolkit",
        "Vite",
        "Node.js",
        "Express",
        "MongoDB",
        "AWS Bedrock",
        "OpenAI API",
        "Google Gemini API",
      ],
      description:
        "An AI aggregator and services platform supporting multi-model chat interfaces, voice rendering, and Amazon Affiliate Product search queries.",
      responsibilities: [
        "Built the integration logic for Amazon Product Lists, formulating prompts to process shopping queries.",
        "Coded the Llama model response parser, resolving JSON output formatting issues with custom regex extractors.",
        "Programmed the dynamic chat input widget, removing italics formatting and matching spacing rules.",
        "Resolved response parsing bugs on the Llama model to guarantee correct JSON rendering in the chatbot UI.",
        "Set up a unified error message display to handle API rate-limiting without interrupting chat sessions.",
      ],
    },
  },
  {
    image: EngageAi,
    alt: "EngageAi Dashboard",
    title: "Engage Ai",
    description:
      "An artificial intelligence-driven applicant vetting and recruitment automation dashboard designed to optimize agency hiring workflows.",
    action: "See More",
    link: "https://engage-ai.tech/",
    projectData: {
      name: "Engage AI",
      tech: [
        "React",
        "Vite",
        "Axios",
        "Tailwind CSS",
        "Headless UI",
        "Heroicons",
        "React Hook Form",
        "Zod",
        "Node.js",
        "Express",
        "Prisma ORM",
        "PostgreSQL",
        "Stripe",
        "Puppeteer",
        "Nodemailer",
      ],
      description:
        "An applicant vetting and recruitment automation dashboard. Scans candidate applications, parses resumes using Puppeteer in headless mode, automates communications, and tracks pipelines.",
      responsibilities: [
        "Built form validations on candidate onboarding and profile modules using React Hook Form and Zod validation.",
        "Wrote Axios interceptors to process token renewals and redirect users on session timeout.",
        "Programmed recruiter email templates using Pug templates and wired them into backend Nodemailer actions.",
        "Configured Stripe integration scripts to handle plan checkouts and manage account limits.",
        "Coded the automated email tracking module, verifying recruiter alerts delivery.",
        "Standardized form validation utilities, reducing Zod schemas footprint across onboarding pages.",
      ],
    },
  },
  {
    image: Heartbeat_Design,
    alt: "Heartbeat_Design Dashboard",
    title: "Heartbeat Design",
    description:
      "An enterprise-grade healthcare management application designed specifically for In Vitro Fertilization (IVF) clinics and embryology laboratories.",
    action: "See More",
    link: "https://www.heartbeat.design/",
    projectData: {
      name: "Heartbeat Design",
      tech: [
        "ReactJS",
        "Redux",
        "Axios",
        "MUI",
        "Styled Components",
        "Devexpress React scheduler",
        "Highcharts",
        "ApexCharts",
        "react-beautiful-dnd",
      ],
      description:
        "An enterprise-grade healthcare management application designed specifically for In Vitro Fertilization (IVF) clinics and embryology laboratories. Embryologists use the interactive dashboard to schedule procedures, set timers, and log developmental details.",
      responsibilities: [
        "Built the clinical forms for the Oocyte Retrieval (OPU 2) module, enabling embryologists to log quality flags.",
        "Programmed the PDF generation template suite for Billing invoices, HCG test reports, and Ultrasound summaries using PagedJS.",
        "Resolved critical timing bugs where sample collection time fields would clear during state transitions in the clinical scheduler.",
        "Rewrote the PDF export engine to ensure that multi-page tables break cleanly without clipping row contents across page margins.",
        "Set up a unified error validation layer that prevents medical staff from saving incomplete sample collection forms.",
      ],
    },
  },
  {
    image: PVDiagnostics,
    alt: "PVDiagnostics Dashboard",
    title: "PV Diagnostics",
    description:
      "An analytical frontend application designed for engineers conducting Quality Assurance (QA) and diagnostic monitoring on industrial solar panel installations.",
    action: "See More",
    link: "https://dashboard.pv-diagnostics.com/",
    projectData: {
      name: "PV Diagnostics",
      tech: [
        "ReactJS",
        "Redux",
        "Axios",
        "Highcharts",
        "ApexCharts",
        "react-google-maps/api",
        "Material-UI",
        "Bootstrap",
        "jszip",
      ],
      description:
        "An analytical application for Quality Assurance and diagnostic monitoring on solar farms. Plotted solar panel modules with coordinates, diagnostic statuses, power degradation percentages, and historical logs onto map interfaces.",
      responsibilities: [
        "Built the data access filters, ensuring selected states persist when engineers toggle layout sidebars.",
        "Programmed the image loading states on the EL (Electroluminescence) testing view to handle heavy diagnostic images.",
        "Fixed the filter reset logic, ensuring that clearing filters resets the sliders' values and updates the active grid.",
        "Added logic that displays all solar module IDs when navigations occur from the mapping dashboard.",
        "Resolved UI lag by virtualizing solar module tables, reducing DOM node counts from 5000+ to under 100 on initial rendering.",
      ],
    },
  },
  {
    image: Reblding,
    alt: "Reblding Dashboard",
    title: "Reblding",
    description:
      "A SaaS construction marketplace and project management platform designed to connect property owners with general contractors and project managers.",
    action: "See More",
    link: "https://www.reblding.com/",
    projectData: {
      name: "REBLDING",
      tech: [
        "ReactJS",
        "Redux Toolkit",
        "Redux Persist",
        "Axios",
        "Vite",
        "Stripe Checkout",
        "Google Maps API",
      ],
      description:
        "A unified workspace where clients request bids, hire certified Project Managers, draft contracts, schedule milestones, and handle escrow payments securely via Stripe.",
      responsibilities: [
        "Built the escrow adjustment module, resolving bugs where deposited amounts would swap values.",
        "Integrated the Project Manager assignment engine for dispatching bids to available PMs in real-time.",
        "Decreased billing errors by writing a custom state validator on the escrow release dashboard.",
        "Wrote polling services that fetch live project updates and contractor leads to keep tables synchronized.",
        "Standardized component styling conventions, reducing the total bundle size of custom CSS sheets.",
      ],
    },
  },
  {
    image: "",
    alt: "Buzzle Mobile Tracking",
    title: "Buzzle App",
    description:
      "A secure, location-based mobile tracking and device management platform designed to help organizations monitor remote devices and employee safety.",
    action: "See More",
    link: "",
    projectData: {
      name: "Buzzle Mobile Tracking App",
      tech: [
        "Flutter",
        "Dart",
        "Provider",
        "Node.js",
        "Express",
        "MongoDB",
        "Firebase FCM",
        "Google Maps API",
      ],
      description:
        "A secure tracking app running persistent background location services, collecting device parameters (battery, connectivity, app usage), and integrating push notifications.",
      responsibilities: [
        "Programmed the Flutter environment loader to load Firebase configurations dynamically from .env.",
        "Refactored location update services to a stable 30-minute interval, reducing battery drain by 40%.",
        "Programmed a dynamic WebView manager inserting scripts to evaluate staff viewing sessions.",
        "Hardened app security by replacing plaintext configuration entries with a secure build-time dotenv tool.",
        "Implemented layout auto-scaling inside DashboardMenuGrid to support dynamic text sizing.",
      ],
    },
  },
];

const userProfile = {
  profileName: profileName,
  profileImage2: profileImage2,
  typeWriterTexts,
  description,
  profileImage,
  mainJobRole,
  aboutDescription,
  personalDetail,
  profileLinks,
  services,
  skills,
  experience,
  education,
  certificates,
  portfolioItems,
  devBlogProfileLink,
  blogs: Blogs,
};

export default userProfile;
