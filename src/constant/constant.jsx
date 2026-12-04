import profileImage from "../assets/images/profile-small.webp";
import profileImage2 from "../assets/images/profile-2.webp";
import ExtraMileAward from "./../assets/certificates/Extra_Mile_Award_Q01_2025.webp";
import UdemyWebDev from "./../assets/certificates/Web_Development_Udemy_course_compeletion_2022.webp";
import NamasteDevNodeJS from "./../assets/certificates/Nameste_dev_nodeJS_compeletion.webp";
import ScalerResponsive from "./../assets/certificates/Responsive_Web_Design_Workshop_2022.webp";
import { getExperienceDuration, getExperienceLabel } from "../utils/career";

const profileName = "Nilesh Kumar";
const mainJobRole = "Full Stack Developer";
const experienceLabel = getExperienceLabel();

const typeWriterTexts = [
  "Senior Frontend Engineer",
  "Full Stack Developer",
  "React & Next.js Specialist",
  "MERN Stack Developer",
];

const description =
  "I write clean, high-performance React, Next.js, and Node.js code—turning complex data grids, node canvases, and AI workflows into fast, reliable products.";

const aboutDescription = `with ${experienceLabel} years of production experience in React, Next.js, TypeScript, and Node.js. I focus on building responsive, maintainable interfaces for data-heavy SaaS platforms, AI evaluation tools, and full-stack web apps.`;

const engineeringHighlights = [
  { title: "Experience", value: `${experienceLabel} Years (Since May 2022)` },
  { title: "Location", value: "Gurgaon, Haryana, India" },
  { title: "Core Stack", value: "React, Next.js, TypeScript, Node.js" },
  { title: "Availability", value: "Open to Senior Frontend / Full-Stack Roles" },
];

const profileLinks = {
  facebook: "https://www.facebook.com/nileshunique/",
  linkedin: "https://www.linkedin.com/in/nileslabs/",
  whatsapp: "https://wa.me/+919911148122",
  phone: "+919911148122",
  phoneDisplay: "(+91) 9911148122",
  email: "nilesh.document1@gmail.com",
  github: "https://github.com/nileslabs",
  location: "Shanti Nagar, Gurgaon, Haryana, India",
};

const devBlogProfileLink = "https://dev.to/api/articles?username=nileslabs";

const engineeringPillars = [
  {
    id: "data-uis",
    title: "High-Density Data & Canvas UIs",
    description:
      "I engineer responsive interfaces for data-intensive workflows—virtualized 10,000+ row AG Grids, interactive React Flow graphs, and Monaco-based editors without frame drops.",
  },
  {
    id: "architecture-perf",
    title: "Frontend Architecture & Performance",
    description:
      "I design modular component systems with predictable state synchronization (TanStack Query, Zustand, Redux Toolkit), route-level code splitting, and resilient error boundaries.",
  },
  {
    id: "fullstack-apis",
    title: "End-to-End Product Delivery",
    description:
      "I ship full-stack features across Next.js, Node.js, Express, GraphQL, and PostgreSQL/MongoDB—bridging API contracts, auth flows, and clean developer experience.",
  },
];

const engineeringStack = [
  {
    category: "Frontend & UI",
    items: [
      "React 19",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "MUI",
      "HTML5 / CSS3",
    ],
  },
  {
    category: "State, Data & Editors",
    items: [
      "TanStack Query",
      "Zustand",
      "Redux Toolkit",
      "AG Grid Enterprise",
      "React Flow",
      "Monaco Editor",
      "React Hook Form",
      "Zod",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "GraphQL",
      "REST APIs",
      "PostgreSQL / Prisma",
      "MongoDB",
      "JWT / Web Crypto",
    ],
  },
  {
    category: "Tooling & Workflow",
    items: ["Vite", "Git & GitHub Actions", "Playwright", "Linear", "Jira", "Notion"],
  },
];

const experience = [
  {
    title: "Frontend & MERN Stack Engineer",
    company: "Oodles Technology",
    duration: getExperienceDuration(),
    description:
      "Building and maintaining production web platforms across AI evaluation tooling, enterprise SaaS, and healthcare domains using React, Next.js, TypeScript, and Node.js.",
    highlights: [
      "Engineered interactive AI Evaluation Playground, feedback overlay, and automated 'Improve Prompt' flows for Future AGI.",
      "Eliminated AG Grid Enterprise memory leaks across 10,000+ row datasets via custom virtualized cell renderers, and cut Monaco Editor modal lag by 45%.",
      "Built full-stack recruitment automation and resume-vetting dashboards (Engage AI) with Prisma, PostgreSQL, Zod, and Stripe.",
      "Delivered multi-project frontend architectures for Heartbeat Design, Reblding, Kaboodle AI, and healthcare/ERP systems.",
    ],
    linkedProjects: [
      { id: "futureagi", label: "Future AGI" },
      { id: "engage-ai", label: "Engage AI" },
      { id: "kaboodle-ai", label: "Kaboodle AI" },
      { id: "reblding", label: "Reblding" },
    ],
  },
];

const education = [
  {
    title: "Bachelor of Computer Application",
    institution: "Indira Gandhi National Open University",
    duration: "July 2015 - June 2021",
    description:
      "Undergraduate program focused on computer science fundamentals, database management, software engineering, and web technologies.",
  },
];

const certificates = [
  {
    title: "Certificate of Appreciation – Extra Mile Award",
    institution: "Oodles Technology",
    duration: "Q1 2025",
    description:
      "Recognized for ownership, consistent production delivery, and resolving complex frontend engineering bottlenecks.",
    image: ExtraMileAward,
  },
  {
    title: "Certificate of Completion – Node.js",
    institution: "Namaste Dev",
    duration: "2022",
    description:
      "Completed backend engineering curriculum covering Node.js runtime internals, Express.js, REST APIs, and authentication.",
    image: NamasteDevNodeJS,
  },
  {
    title: "The Complete 2022 Web Development Bootcamp",
    institution: "Udemy",
    duration: "2022",
    description:
      "Full-stack web fundamentals covering modern JavaScript, responsive layouts, Node.js, and database design.",
    image: UdemyWebDev,
  },
  {
    title: "Responsive Web Page Design Workshop",
    institution: "Scaler Academy",
    duration: "2022",
    description:
      "Focused workshop on responsive CSS Grid, Flexbox, and mobile-first layout architecture.",
    image: ScalerResponsive,
  },
];

const userProfile = {
  profileName,
  profileImage2,
  typeWriterTexts,
  description,
  profileImage,
  mainJobRole,
  aboutDescription,
  engineeringHighlights,
  profileLinks,
  engineeringPillars,
  engineeringStack,
  experience,
  education,
  certificates,
  devBlogProfileLink,
};

export default userProfile;
