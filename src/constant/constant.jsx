import profileImage from "../assets/images/profile-small.webp";
import profileImage2 from "../assets/images/profile-2.webp";
import responsive from "./../assets/images/icons/responsive.svg";
import ExtraMileAward from "./../assets/certificates/Extra_Mile_Award_Q01_2025.webp";
import UdemyWebDev from "./../assets/certificates/Web_Development_Udemy_course_compeletion_2022.webp";
import NamasteDevNodeJS from "./../assets/certificates/Nameste_dev_nodeJS_compeletion.webp";
import ScalerResponsive from "./../assets/certificates/Responsive_Web_Design_Workshop_2022.webp";
import frontEnd from "./../assets/images/icons/front-end.svg";
import backend from "./../assets/images/icons/backend.svg";
import api from "./../assets/images/icons/api.svg";
import { portfolioItems } from "./projectsData";
import { FaCss3, FaGitAlt, FaHtml5, FaNodeJs, FaReact } from "react-icons/fa";
import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiRedux,
  SiReacthookform,
  SiReactquery,
  SiJira,
  SiLinear,
} from "react-icons/si";
import { BsGrid3X3Gap } from "react-icons/bs";
import { RiNextjsLine, RiNotionFill } from "react-icons/ri";
import { Blogs } from "./blogs";
import { getExperienceDuration, getExperienceLabel } from "../utils/career";

const profileName = "Nilesh Kumar";
const typeWriterTexts = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Software Engineer",
  "Web Developer",
  "UI Developer / Designer",
];
const mainJobRole = "Full Stack Developer";
const experienceLabel = getExperienceLabel();
const description =
  `I’m a passionate and detail-oriented Front-End Developer with over ${experienceLabel} years of experience building responsive, accessible, and SEO-optimized web interfaces. I specialize in modern front-end technologies including ReactJS, NextJS, NodeJS, ExpressJS and MongoDB.`;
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
  linkedin: "https://www.linkedin.com/in/nileslabs/",
  whatsapp: "https://wa.me/+919911148122",
  phone: "+919911148122",
  email: "nilesh.document1@gmail.com",
  github: "https://github.com/nileslabs",
  location: "Shanti Nagar, Gurgaon, Haryana, India",
};

const devBlogProfileLink = "https://dev.to/api/articles?username=nileslabs";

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
    link: "https://react-hook-form.com/",
  },
  {
    name: "React-Query",
    icon: <SiReactquery />,
    type: "icon",
    color: "bg-blue-400",
    rating: "4",
    link: "https://tanstack.com/query/latest",
  },
  {
    name: "React-Ag-Grid",
    icon: <BsGrid3X3Gap />,
    type: "icon",
    color: "bg-orange-400",
    rating: "4",
    link: "https://www.ag-grid.com/react-data-grid/",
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
    duration: getExperienceDuration(),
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
