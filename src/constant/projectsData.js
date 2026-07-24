import EngageAi from "../assets/images/projects/EngageAi.webp";
import Reblding from "../assets/images/projects/Reblding.webp";
import Kaboodle from "../assets/images/projects/Kaboodle.webp";
import futureagi from "../assets/images/projects/futureagi.webp";
import miseit from "../assets/images/projects/miseit.webp";
import Heartbeat_Design from "../assets/images/projects/Heartbeat_Design.webp";
import PVDiagnostics from "../assets/images/projects/PVDiagnostics.webp";

export const portfolioItems = [
  {
    id: "futureagi",
    isFeatured: true,
    status: "Live",
    category: "AI Platforms",
    aliasName: "",
    image: futureagi,
    alt: "Future AGI",
    title: "Future AGI",
    description:
      "An enterprise-grade AI Agent Evaluation and Lifecycle Management platform to test, evaluate, and trace LLM applications 10x faster.",
    action: "See More",
    link: "https://app.futureagi.com/",
    projectData: {
      id: "futureagi",
      name: "Future AGI",
      aliasName: "",
      isFeatured: true,
      status: "Live",
      category: "AI Platforms",
      role: "Lead Frontend Engineer",
      duration: "2023 - Present",
      tech: [
        "ReactJS",
        "Next.js",
        "TypeScript",
        "MUI",
        "React Flow (@xyflow/react)",
        "Ag-Grid Enterprise",
        "Monaco Editor",
        "TanStack Query",
        "Zustand",
        "Stripe",
      ],
      description:
        "An enterprise-grade AI Agent Evaluation and Lifecycle Management platform to monitor, grade, and trace multi-agent setups. Developers can trace LLM calls, run batch evaluations, construct datasets, and measure prompt efficiency in real-time.",
      businessProblem:
        "Multi-agent AI systems often experience hallucination, latency spikes, and opaque prompt performance. FutureAGI eliminates blank-box testing by giving AI engineers deep execution graph tracing, prompt diffing, and automated dataset benchmarking.",
      userRoles: [
        "AI Engineers (Prompt testing, tracing, evaluation playgrounds)",
        "Data Scientists (Dataset construction & column metrics mapping)",
        "Enterprise Admins (Team workspace permissions & Stripe usage billing)",
      ],
      security: [
        "Encrypted API token storage for multi-provider integrations (OpenAI, Claude, Llama)",
        "Role-Based Access Control (RBAC) across multi-tenant workspaces",
        "Isolated evaluation sandboxes for proprietary dataset privacy",
      ],
      performanceHits: [
        "Resolved Ag-Grid memory leaks during 10,000+ row dataset rendering via custom cell virtualization.",
        "Reduced prompt improvement modal latency by 45% using debounced Monaco Editor state syncing.",
      ],
      futureRoadmap: [
        "Add automated CI/CD pipeline triggers for regression testing of LLM agent versions.",
        "Integrate real-time audio & multimodal evaluation metrics.",
      ],
      capabilities: [
        "Interactive Evaluation Playground with real-time prompt generation & testing.",
        "Visual execution graphs using React Flow to visualize multi-agent topologies and latency.",
        "Monaco Editor integration for IDE-like prompt writing & JSON template schema validation.",
        "Dataset Builder for batch uploading tabular datasets and running automated grading rules.",
        "Ag-Grid Enterprise implementation for high-density evaluation results rendering.",
      ],
      responsibilities: [
        "Designed and built the feedback overlay module and feedback submission dialog on the Evaluation Playground.",
        "Programmed the 'Improve Prompt' modal logic to execute automated refinement on prompt templates.",
        "Formulated bug fixes for dataset mapping and resolved column selection overflows in metrics grids.",
        "Resolved high-frequency memory leaks associated with rendering large evaluation grids (Ag-Grid) via optimized cell renderers.",
        "Standardized error boundaries across dynamic chart sections to prevent page crashes during faulty API responses.",
      ],
      learnings: [
        "Advanced state synchronization between Zustand local node states and TanStack Query server data.",
        "Optimizing massive canvas graphs and data tables without causing UI re-render bottlenecks.",
        "Designing intuitive playground UIs for complex AI agent evaluation workflows.",
      ],
      screenshots: [
        { url: futureagi, caption: "Future AGI Evaluation Playground & Analytics Dashboard" },
      ],
    },
  },
  {
    id: "engage-ai",
    isFeatured: true,
    status: "Live",
    category: "AI Platforms",
    aliasName: "Recruit AI",
    image: EngageAi,
    alt: "EngageAi Dashboard",
    title: "Engage AI",
    description:
      "An artificial intelligence-driven applicant vetting and recruitment automation dashboard designed to optimize agency hiring workflows.",
    action: "See More",
    link: "https://engage-ai.tech/",
    projectData: {
      id: "engage-ai",
      name: "Engage AI",
      aliasName: "Recruit AI",
      isFeatured: true,
      status: "Live",
      category: "AI Platforms",
      role: "Full Stack Engineer",
      duration: "2023 - 2024",
      tech: [
        "React",
        "Vite",
        "Axios",
        "Tailwind CSS",
        "Headless UI",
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
        "An applicant vetting and recruitment automation dashboard (also known as Recruit AI). Scans candidate applications, parses resumes using Puppeteer in headless mode, automates communications, and tracks candidate pipelines seamlessly.",
      businessProblem:
        "Recruitment agencies waste hundreds of hours manually screening resumes and organizing candidate email threads. Engage AI automates parsing, candidate scoring, recruiter alerts, and pipeline progression.",
      userRoles: [
        "Recruiters / Hiring Managers (Pipeline tracking, bulk email dispatch, score reviews)",
        "Agency Administrators (Credit purchases, recruiter onboarding, team analytics)",
      ],
      security: [
        "JWT token auto-rotation and session timeout redirect interceptors",
        "Strict input validation schemas built with Zod to prevent script injection in resume inputs",
        "PCI-compliant subscription checkouts powered by Stripe Webhooks",
      ],
      performanceHits: [
        "Optimized Puppeteer headless PDF resume parser to process applications in under 2.5 seconds.",
        "Reduced Zod form validation bundle footprint by 30% using modular utility helpers.",
      ],
      futureRoadmap: [
        "Integrate AI voice interview screening bots for initial candidate phone screens.",
        "Add automated LinkedIn candidate sourcing integrations.",
      ],
      capabilities: [
        "Automated candidate resume parsing and scoring pipeline using Puppeteer.",
        "Interactive candidate pipeline Kanban boards with stage drag-and-drop.",
        "Recruiter email automation with custom Pug templates and Nodemailer engine.",
        "Stripe checkout integration for subscription plans and candidate vetting credits.",
        "Secure auth workflows with JWT rotation and role-based agency permissions.",
      ],
      responsibilities: [
        "Built form validations on candidate onboarding and profile modules using React Hook Form and Zod validation.",
        "Wrote Axios interceptors to process token renewals and redirect users on session timeout.",
        "Programmed recruiter email templates using Pug templates and wired them into backend Nodemailer actions.",
        "Configured Stripe integration scripts to handle plan checkouts and manage account limits.",
        "Coded the automated email tracking module, verifying recruiter alerts delivery.",
        "Standardized form validation utilities, reducing Zod schemas footprint across onboarding pages.",
      ],
      learnings: [
        "Building scalable recruitment automation workflows with strict backend validation.",
        "Implementing reliable headless web scrapers and document parsers.",
        "Architecting multi-tier subscription billing with Stripe and Prisma ORM.",
      ],
      screenshots: [
        { url: EngageAi, caption: "Engage AI Candidate Vetting & Pipeline Management Dashboard" },
      ],
    },
  },
  {
    id: "miseit-ai",
    isFeatured: true,
    status: "Live",
    category: "AI Platforms",
    aliasName: "",
    image: miseit,
    alt: "MiseIt AI",
    title: "MiseIt AI",
    description:
      "An AI-powered restaurant operations and compliance management platform utilizing generative AI (Gemini) to optimize backend processes.",
    action: "See More",
    link: "https://miseit.ai/",
    projectData: {
      id: "miseit-ai",
      name: "MiseIt AI",
      aliasName: "",
      isFeatured: true,
      status: "Live",
      category: "AI Platforms",
      role: "Full Stack Engineer (Web & Mobile)",
      duration: "2023 - 2024",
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
      businessProblem:
        "High staff turnover in restaurant kitchens leads to food safety non-compliance and inconsistent recipe execution. MiseIt AI provides instant AI assistant queries over digital SOPs and automated shift scheduling.",
      userRoles: [
        "Kitchen Staff / Chefs (Recipe lookups, safety checklists, shift schedules)",
        "Restaurant Managers (SOP document uploads, role permission edits, shift assignments)",
        "Franchise Owners (Multi-location analytics and billing controls)",
      ],
      security: [
        "Role-based permission access controller on document edit modals to restrict sensitive SOPs",
        "HTTP-only cookie auth validation and dynamic route guards",
        "Supabase Row-Level Security (RLS) policies for multi-location data isolation",
      ],
      performanceHits: [
        "Optimized React Native mobile APK size by 35% using Proguard release shrinking rules.",
        "Implemented silent JWT refresh loops preventing app logouts during kitchen shift usage.",
      ],
      futureRoadmap: [
        "Add offline local vector cache for kitchen environments with spotty Wi-Fi.",
        "Integrate IoT temperature sensor data directly into automated safety logs.",
      ],
      capabilities: [
        "Gemini AI integration for instant recipe query and food safety SOP assistance.",
        "Cross-platform Web & React Native Mobile applications for staff schedule access.",
        "Role-based permission access controller on document edit modals.",
        "Supabase PostgreSQL storage with Django REST Framework API backends.",
      ],
      responsibilities: [
        "Built the Axios Interceptor setup inside the web project for JWT token injection and silent refresh.",
        "Coded the role-based permission access controller on document edit modals to restrict SOP visibility.",
        "Optimized the React Native mobile app bundle, reducing APK size by 35% using Proguard release rules.",
        "Designed the React Native theme system and built secure JWT token refresh loops.",
        "Hardened dashboard security by introducing route guards and strict HTTP-only cookie validations.",
      ],
      learnings: [
        "Integrating RAG vector query flows with Google Gemini AI models.",
        "Optimizing React Native mobile app bundles for production distribution.",
        "Managing synchronized state across cross-platform web and mobile frontends.",
      ],
      screenshots: [
        { url: miseit, caption: "MiseIt AI Restaurant Operations & Recipe Assistant Interface" },
      ],
    },
  },
  {
    id: "pv-diagnostics",
    isFeatured: true,
    status: "Live",
    category: "SaaS & Enterprise",
    aliasName: "",
    image: PVDiagnostics,
    alt: "PVDiagnostics Dashboard",
    title: "PV Diagnostics",
    description:
      "An analytical frontend application designed for engineers conducting Quality Assurance (QA) and diagnostic monitoring on industrial solar panel installations.",
    action: "See More",
    link: "https://dashboard.pv-diagnostics.com/",
    projectData: {
      id: "pv-diagnostics",
      name: "PV Diagnostics",
      aliasName: "",
      isFeatured: true,
      status: "Live",
      category: "SaaS & Enterprise",
      role: "Frontend Engineer",
      duration: "2022 - 2023",
      tech: [
        "ReactJS",
        "Redux",
        "Axios",
        "Highcharts",
        "ApexCharts",
        "react-google-maps/api",
        "Material-UI",
        "Bootstrap",
        "JSZip",
      ],
      description:
        "An analytical application for Quality Assurance and diagnostic monitoring on solar farms. Plotted solar panel modules with coordinates, diagnostic statuses, power degradation percentages, and historical logs onto interactive map interfaces.",
      businessProblem:
        "Solar farms containing thousands of PV modules lack unified visual tools to map defect locations and measure power output degradation. PV Diagnostics aggregates spatial map data, EL thermal images, and degradation charts into one dashboard.",
      userRoles: [
        "Field Engineers (Map module inspections, EL image review, filter toggling)",
        "QA Analysts (Power degradation reporting, zip exports of inspection logs)",
      ],
      security: [
        "Role-based asset view boundaries ensuring field engineers access assigned solar farms only",
        "Sanitized payload parameters for high-frequency map coordinate updates",
      ],
      performanceHits: [
        "Virtualizing solar module tables reduced DOM node count from 5,000+ to under 100, eliminating lag.",
        "Lazy loading EL diagnostic images reduced initial dashboard load times by 60%.",
      ],
      futureRoadmap: [
        "Integrate automated drone thermal image recognition models for hands-free defect detection.",
        "Add offline map caching for remote solar field inspections.",
      ],
      capabilities: [
        "Interactive solar farm map layer with module coordinate mapping via Google Maps API.",
        "Electroluminescence (EL) solar panel testing view with deep image analysis tooltips.",
        "High-performance virtualized tables handling over 5,000 solar module data points.",
        "Interactive degradation analytics charts using Highcharts and ApexCharts.",
      ],
      responsibilities: [
        "Built the data access filters, ensuring selected states persist when engineers toggle layout sidebars.",
        "Programmed the image loading states on the EL (Electroluminescence) testing view to handle heavy diagnostic images.",
        "Fixed the filter reset logic, ensuring that clearing filters resets the sliders' values and updates the active grid.",
        "Added logic that displays all solar module IDs when navigations occur from the mapping dashboard.",
        "Resolved UI lag by virtualizing solar module tables, reducing DOM node counts from 5000+ to under 100 on initial rendering.",
      ],
      learnings: [
        "DOM table virtualization techniques for smooth 60fps rendering of massive datasets.",
        "Geospatial plotting and marker clustering using React Google Maps API.",
        "Optimizing heavy image rendering pipelines for diagnostic thermal photos.",
      ],
      screenshots: [
        { url: PVDiagnostics, caption: "PV Diagnostics Solar Farm Monitoring & QA Dashboard" },
      ],
    },
  },
  {
    id: "meds15",
    isFeatured: false,
    status: "Case Study",
    category: "Healthcare & ERP",
    aliasName: "astro_erp / Pharmacy ERP",
    image: "",
    alt: "Meds15 Dashboard",
    title: "Meds15",
    description:
      "A state-of-the-art, multi-tenant Enterprise Resource Planning (ERP) platform custom-designed to modernize pharmacy operations and retail workflows.",
    action: "See More",
    link: "",
    projectData: {
      id: "meds15",
      name: "Meds15 (Pharmacy ERP)",
      aliasName: "astro_erp / Pharmacy ERP",
      isFeatured: false,
      status: "Case Study",
      category: "Healthcare & ERP",
      role: "Lead Frontend Engineer",
      duration: "2024 - Present",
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
        "A state-of-the-art, multi-tenant Enterprise Resource Planning (ERP) platform custom-designed to modernize pharmacy operations and retail workflows (also known as Astro ERP). It includes digital Point of Sale (POS), real-time inventory tracking, expiration alerts, subscription management, billing modifications, and Multi-tenant analytics.",
      businessProblem:
        "Retail pharmacies struggle with prescription safety checks, stock expiration waste, and multi-store billing complexity. Meds15 centralizes Point of Sale (POS), inventory alerts, prescription verification, and multi-tenant admin billing.",
      userRoles: [
        "Pharmacy Staff (POS checkout, barcode scanning, prescription validation checks)",
        "Store Managers (Stock replenishment, expiration monitoring, staff sales audit)",
        "Superadmins (Multi-tenant billing, subscription plan upgrades/downgrades, invoice decoding)",
      ],
      security: [
        "Strict country-code phone validation schemas powered by Zod",
        "Client-side Base64 binary invoice decoder ensuring secure PDF billing downloads",
        "Multi-tenant tenant isolation protecting store inventory ledgers",
      ],
      performanceHits: [
        "Cut redundant API polls by 50% using selective RTK Query cache invalidation.",
        "Built responsive Ag-Grid billing tables handling thousands of transaction lines smoothly.",
      ],
      futureRoadmap: [
        "Integrate direct barcode scanner support (`html5-qrcode`) in POS checkout views.",
        "Add offline Service Worker support for uninterrupted checkout during network drops.",
      ],
      capabilities: [
        "Prescription validation & digital Point of Sale (POS) transaction processing.",
        "Real-time stock level monitoring with automated expiry date flags.",
        "Multi-tenant administrative subscription dashboard with dynamic upgrade/downgrade workflows.",
        "Client-side binary Base64 invoice generator and PDF viewer.",
        "Ag-Grid financial reports and transaction ledger tables.",
      ],
      responsibilities: [
        "Architected and implemented the core administrative subscription dashboard.",
        "Developed the dynamic Change Plan workflow, including the interactive ChangePlanModal for tier upgrades/downgrades.",
        "Integrated RTK Query mutations to handle auto-renewal states on the admin billing backend.",
        "Implemented client-side binary base64 decoder for downloading and viewing historical invoices.",
        "Formulated and integrated strict phone number validation rules inside TenantFormModal using Zod.",
        "Responsible for securing client-side payment workflows and implementing responsive Ag-Grid tables.",
      ],
      learnings: [
        "Mastered React 19 architecture and experimental Tailwind CSS v4 compiler configurations.",
        "Multi-tenant state isolation and selective RTK Query cache invalidation.",
        "Advanced client-side PDF/invoice binary decoding.",
      ],
      screenshots: [],
    },
  },
  {
    id: "heartbeat-design",
    isFeatured: false,
    status: "Live",
    category: "Healthcare & ERP",
    aliasName: "KRB Lab Module",
    image: Heartbeat_Design,
    alt: "Heartbeat_Design Dashboard",
    title: "Heartbeat Design",
    description:
      "An enterprise-grade healthcare management application designed specifically for In Vitro Fertilization (IVF) clinics and embryology laboratories.",
    action: "See More",
    link: "https://www.heartbeat.design/",
    projectData: {
      id: "heartbeat-design",
      name: "Heartbeat Design",
      aliasName: "KRB Lab Module",
      isFeatured: false,
      status: "Live",
      category: "Healthcare & ERP",
      role: "Frontend Developer",
      duration: "2022 - 2023",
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
        "An enterprise-grade healthcare management application designed specifically for In Vitro Fertilization (IVF) clinics and embryology laboratories (also known as KRB Lab Module). Embryologists use the interactive dashboard to schedule procedures, set timers, and log developmental details.",
      businessProblem:
        "IVF clinics require ultra-precise clinical timers, sample tracking, and error-free embryology procedure records. Heartbeat Design digitizes Oocyte Retrieval (OPU 2), embryo development logs, procedure scheduling, and clinical PDF reports.",
      userRoles: [
        "Embryologists (Clinical procedure logging, oocyte quality grading, incubation timers)",
        "Lab Directors (Interactive DevExpress procedure scheduler, developmental charts)",
        "Billing Staff (Automated medical PDF invoice generation via PagedJS)",
      ],
      security: [
        "HIPAA-aligned clinical data validation layer preventing incomplete sample collection forms",
        "Strict input sanitization for sensitive patient lab records",
      ],
      performanceHits: [
        "Rewrote PagedJS PDF export engine to prevent multi-page table clipping across page breaks.",
        "Resolved timer state reset bugs during schedule drag-and-drop transitions.",
      ],
      futureRoadmap: [
        "Integrate direct incubator sensor APIs for automated environmental monitoring alerts.",
      ],
      capabilities: [
        "Oocyte Retrieval (OPU 2) clinical logging modules for embryologists.",
        "Interactive procedure scheduler built with DevExpress React Scheduler.",
        "Medical PDF generation suite (Billing, HCG tests, Ultrasound) powered by PagedJS.",
        "Drag-and-drop embryo developmental tracking timelines.",
      ],
      responsibilities: [
        "Built the clinical forms for the Oocyte Retrieval (OPU 2) module, enabling embryologists to log quality flags.",
        "Programmed the PDF generation template suite for Billing invoices, HCG test reports, and Ultrasound summaries using PagedJS.",
        "Resolved critical timing bugs where sample collection time fields would clear during state transitions in the clinical scheduler.",
        "Rewrote the PDF export engine to ensure that multi-page tables break cleanly without clipping row contents across page margins.",
        "Set up a unified error validation layer that prevents medical staff from saving incomplete sample collection forms.",
      ],
      learnings: [
        "Developing strict, HIPAA-compliant healthcare data collection interfaces.",
        "Complex schedule state synchronization and custom medical PDF report generation with PagedJS.",
      ],
      screenshots: [
        { url: Heartbeat_Design, caption: "Heartbeat Design IVF Clinic & Embryology Management System" },
      ],
    },
  },
  {
    id: "chatwell-ai",
    isFeatured: false,
    status: "Case Study",
    category: "AI Platforms",
    aliasName: "Story Lego",
    image: "",
    alt: "Chatwell AI Platform",
    title: "Chatwell AI",
    description:
      "An AI-powered voice thought organization and automated story composition platform that turns raw audio memos into published narratives.",
    action: "See More",
    link: "",
    projectData: {
      id: "chatwell-ai",
      name: "Chatwell AI",
      aliasName: "Story Lego",
      isFeatured: false,
      status: "Case Study",
      category: "AI Platforms",
      role: "Frontend Engineer",
      duration: "2023 - 2024",
      tech: [
        "React",
        "Redux Toolkit",
        "Web Audio API",
        "WaveSurfer.js",
        "react-speech-recognition",
        "Tailwind CSS",
        "Axios",
        "jsPDF",
      ],
      description:
        "An AI-powered voice productivity and audio storytelling platform (also known as Story Lego / WriteOutLoud). Captures unscripted voice memos, renders real-time audio waveforms, performs browser-native speech-to-text, and triggers AI narrative generation.",
      businessProblem:
        "Writers and content creators often suffer from writer's block and fragmented spoken voice notes. Chatwell AI records voice memos, transcribes speech in real time, and synthesizes structured Markdown stories with PDF/audio exports.",
      userRoles: [
        "Content Creators & Writers (Voice recording, live transcript edits, story generation)",
        "Podcasters & Storytellers (Thought session grouping, PDF/Base64 audio export)",
      ],
      security: [
        "JWT authentication for user thought sessions and cloud story sync",
        "Browser-native Web Audio sandboxing for safe microphone recording",
      ],
      performanceHits: [
        "Optimized WaveSurfer.js canvas rendering to render audio waveforms smoothly on mobile browsers.",
      ],
      futureRoadmap: [
        "Add multi-speaker voice identification (diarization).",
        "Integrate direct export to WordPress and Medium publishing platforms.",
      ],
      capabilities: [
        "Real-time audio waveform visualization powered by WaveSurfer.js.",
        "Speech-to-text stream transcription with inline browser editing.",
        "AI narrative composer transforming voice notes into structured Markdown stories.",
        "Export stories to formatted PDF files and Base64 audio narratives.",
      ],
      responsibilities: [
        "Built the audio recording and WaveSurfer.js waveform visualizer component.",
        "Integrated browser-native speech recognition hooks for live transcript display.",
        "Developed thought session management interfaces allowing users to group audio snippets into story outlines.",
        "Implemented PDF narrative exporter using jsPDF and formatted story templates.",
      ],
      learnings: [
        "Manipulating Web Audio API buffers and managing canvas waveform rendering.",
        "Building real-time Speech-to-Text streaming interfaces in React.",
      ],
      screenshots: [],
    },
  },
  {
    id: "kaboodle-ai",
    isFeatured: false,
    status: "Live",
    category: "AI Platforms",
    aliasName: "",
    image: Kaboodle,
    alt: "Kaboodle Dashboard",
    title: "Kaboodle AI",
    description:
      "An all-in-one Artificial Intelligence aggregator and services platform accessing text, image, audio, and video synthesis.",
    action: "See More",
    link: "",
    projectData: {
      id: "kaboodle-ai",
      name: "Kaboodle AI Portal",
      aliasName: "",
      isFeatured: false,
      status: "Live",
      category: "AI Platforms",
      role: "Full Stack Developer",
      duration: "2023",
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
      businessProblem:
        "Users have to switch between multiple standalone AI platforms for text generation, image creation, and product queries. Kaboodle AI aggregates OpenAI, Claude, Llama, and AWS Bedrock models under one subscription portal.",
      userRoles: [
        "General AI Users (Multi-model chat, voice synthesis, shopping queries)",
        "Subscribers (Subscription tier credit tracking & API usage)",
      ],
      security: [
        "Unified rate-limiting error handler preventing API quota overages",
        "Regex JSON extractors ensuring strict schema parsing from model outputs",
      ],
      performanceHits: [
        "Formulated regex extractors to resolve JSON output syntax errors from Llama model responses.",
      ],
      futureRoadmap: [
        "Add multimodal video generation tools using Runway & Sora APIs.",
      ],
      capabilities: [
        "Multi-model AI chat interface supporting OpenAI, Claude, and Llama LLMs.",
        "Amazon Affiliate Product search query integration with automated prompt parsing.",
        "Voice rendering and TTS response generation.",
        "Rate-limiting error handler and graceful fallback handling.",
      ],
      responsibilities: [
        "Built the integration logic for Amazon Product Lists, formulating prompts to process shopping queries.",
        "Coded the Llama model response parser, resolving JSON output formatting issues with custom regex extractors.",
        "Programmed the dynamic chat input widget, removing italics formatting and matching spacing rules.",
        "Resolved response parsing bugs on the Llama model to guarantee correct JSON rendering in the chatbot UI.",
        "Set up a unified error message display to handle API rate-limiting without interrupting chat sessions.",
      ],
      learnings: [
        "Aggregating multiple LLM APIs through unified frontend streaming interfaces.",
        "Parsing complex unstructured AI model responses into validated UI JSON formats.",
      ],
      screenshots: [
        { url: Kaboodle, caption: "Kaboodle AI Multi-Model Aggregator & Chat Portal" },
      ],
    },
  },
  {
    id: "reblding",
    isFeatured: false,
    status: "Live",
    category: "SaaS & Enterprise",
    aliasName: "",
    image: Reblding,
    alt: "Reblding Dashboard",
    title: "Reblding",
    description:
      "A SaaS construction marketplace and project management platform designed to connect property owners with general contractors and project managers.",
    action: "See More",
    link: "https://www.reblding.com/",
    projectData: {
      id: "reblding",
      name: "REBLDING",
      aliasName: "",
      isFeatured: false,
      status: "Live",
      category: "SaaS & Enterprise",
      role: "Frontend Developer",
      duration: "2022 - 2023",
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
      businessProblem:
        "Property owners face bid opacity, delayed milestones, and payment risk when hiring contractors. REBLDING offers verified project manager dispatch, escrow payment holds, and transparent bid scheduling.",
      userRoles: [
        "Property Owners (Post construction requests, fund escrow, review milestones)",
        "Contractors / PMs (Submit bids, log progress updates, request escrow releases)",
      ],
      security: [
        "Custom state validator on escrow release dashboard preventing double payouts",
        "Stripe Escrow security integrations for milestone fund holds",
      ],
      performanceHits: [
        "Wrote optimized polling services to sync contractor leads without triggering unnecessary UI re-renders.",
      ],
      futureRoadmap: [
        "Integrate 3D BIM model viewer for direct architectural blueprint inspection.",
      ],
      capabilities: [
        "Construction bid management and milestone schedule tracker.",
        "Stripe Escrow payment adjustments and release validator.",
        "Real-time Project Manager dispatch engine with Google Maps location matching.",
        "Polling services for live lead synchronization.",
      ],
      responsibilities: [
        "Built the escrow adjustment module, resolving bugs where deposited amounts would swap values.",
        "Integrated the Project Manager assignment engine for dispatching bids to available PMs in real-time.",
        "Decreased billing errors by writing a custom state validator on the escrow release dashboard.",
        "Wrote polling services that fetch live project updates and contractor leads to keep tables synchronized.",
        "Standardized component styling conventions, reducing the total bundle size of custom CSS sheets.",
      ],
      learnings: [
        "Handling multi-step financial escrow workflows with strict state validation.",
        "Geospatial job dispatching systems in React.",
      ],
      screenshots: [
        { url: Reblding, caption: "REBLDING Construction Marketplace & Escrow Portal" },
      ],
    },
  },
  {
    id: "mentel-app",
    isFeatured: false,
    status: "Case Study",
    category: "Healthcare & ERP",
    aliasName: "",
    image: "",
    alt: "MenTel Telehealth Portal",
    title: "MenTel App",
    description:
      "A modern mental health telehealth portal facilitating secure, real-time communication and case management between clinicians and patients.",
    action: "See More",
    link: "",
    projectData: {
      id: "mentel-app",
      name: "MenTel (Mental Health Portal)",
      aliasName: "",
      isFeatured: false,
      status: "Case Study",
      category: "Healthcare & ERP",
      role: "Frontend Engineer",
      duration: "2023",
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
      businessProblem:
        "Telehealth patients require instant therapist messaging, mood tracking analytics, and fast provider discovery. MenTel provides real-time WebSockets chat, specialty filters, and alert histories.",
      userRoles: [
        "Patients (Therapist search, real-time chat, notification feed, mood charts)",
        "Clinicians / Therapists (Active patient messaging, case file notes)",
      ],
      security: [
        "WebSocket authentication over STOMP/SockJS protocols",
        "Geoapify API location query sanitization",
      ],
      performanceHits: [
        "Implemented infinite-scroll pagination in notification alerts, cutting initial render DOM overhead by 70%.",
      ],
      futureRoadmap: [
        "Integrate WebRTC HD video calling directly inside the chat interface.",
      ],
      capabilities: [
        "Real-time WebSocket chat (SockJS + StompJS) between patients and therapists.",
        "Infinite-scroll notification alert history.",
        "Provider filter system search by medical specialty & location via Geoapify API.",
        "Clinical mood tracking analytics with Recharts.",
      ],
      responsibilities: [
        "Refactored chat database queries to load active user chat histories regardless of session types.",
        "Programmed infinite-scroll pagination logic inside PatientNotificationsList to load historical alerts.",
        "Developed the sidebar filter system, resolving a critical issue where contacts like testX failed to display.",
        "Integrated the ProviderFilter layout interface to organize provider lists by specialty.",
        "Optimized notification list rendering, reducing UI freezing during batch message alerts.",
      ],
      learnings: [
        "Managing persistent WebSocket connections with SockJS and StompJS in React.",
        "Infinite scroll virtualization and memory management for message feeds.",
      ],
      screenshots: [],
    },
  },
  {
    id: "buzzle-app",
    isFeatured: false,
    status: "Case Study",
    category: "Mobile Apps",
    aliasName: "",
    image: "",
    alt: "Buzzle Mobile Tracking",
    title: "Buzzle App",
    description:
      "A secure, location-based mobile tracking and device management platform designed to help organizations monitor remote devices and employee safety.",
    action: "See More",
    link: "",
    projectData: {
      id: "buzzle-app",
      name: "Buzzle Mobile Tracking App",
      aliasName: "",
      isFeatured: false,
      status: "Case Study",
      category: "Mobile Apps",
      role: "Mobile Developer",
      duration: "2023",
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
      businessProblem:
        "Organizations managing remote field teams require real-time location tracking and device telemetry without draining mobile device battery life. Buzzle optimizes background GPS intervals and telemetry streaming.",
      userRoles: [
        "Field Workers (Background location tracking, safety notifications)",
        "Fleet Managers (Real-time device tracking map, battery alerts)",
      ],
      security: [
        "Secure build-time dotenv tool replacing plaintext API keys",
        "Encrypted background location telemetry transmissions",
      ],
      performanceHits: [
        "Refactored location update service to a 30-minute interval, reducing battery drain by 40%.",
      ],
      futureRoadmap: [
        "Add geofencing alerts for entry/exit into restricted work zones.",
      ],
      capabilities: [
        "Persistent background GPS location updates at optimized battery intervals.",
        "Device telemetry collection (battery level, network status, app usage stats).",
        "Firebase Cloud Messaging (FCM) real-time push alerts.",
        "Dynamic WebView manager for staff session evaluations.",
      ],
      responsibilities: [
        "Programmed the Flutter environment loader to load Firebase configurations dynamically from .env.",
        "Refactored location update services to a stable 30-minute interval, reducing battery drain by 40%.",
        "Programmed a dynamic WebView manager inserting scripts to evaluate staff viewing sessions.",
        "Hardened app security by replacing plaintext configuration entries with a secure build-time dotenv tool.",
        "Implemented layout auto-scaling inside DashboardMenuGrid to support dynamic text sizing.",
      ],
      learnings: [
        "Optimizing Flutter background location services for battery efficiency.",
        "Building resilient mobile telemetry streaming to Express/MongoDB backends.",
      ],
      screenshots: [],
    },
  },
  {
    id: "caregrowth-app",
    isFeatured: false,
    status: "Case Study",
    category: "Mobile Apps",
    aliasName: "Language Learning App",
    image: "",
    alt: "CareGrowth Language Mobile App",
    title: "CareGrowth App",
    description:
      "An AI-powered mobile language learning platform enabling home care professionals to master workplace English through interactive speech evaluation.",
    action: "See More",
    link: "",
    projectData: {
      id: "caregrowth-app",
      name: "CareGrowth Language App",
      aliasName: "Language Learning App",
      isFeatured: false,
      status: "Case Study",
      category: "Mobile Apps",
      role: "Frontend / Mobile Engineer",
      duration: "2023 - 2024",
      tech: [
        "React Native",
        "TypeScript",
        "Zustand",
        "Axios",
        "OpenAI TTS API",
        "Whisper STT API",
        "iOS/Android Native Audio",
      ],
      description:
        "An AI-driven React Native mobile app helping healthcare & home care caregivers master workplace English. Features speech recognition scoring (Whisper STT), OpenAI Text-to-Speech (TTS), and an AI tutor named 'Jòj'.",
      businessProblem:
        "Non-native English-speaking caregivers encounter communication barriers when caring for clients. CareGrowth provides scenario-based lessons, native audio recording evaluations, and conversational AI practice.",
      userRoles: [
        "Caregivers & Aides (Interactive speech modules, pronunciation scoring, AI tutor Jòj)",
        "Home Care Agencies (Caregiver module progress analytics)",
      ],
      security: [
        "Secure native audio hardware bindings on iOS & Android",
        "Encrypted user lesson state saved in Zustand persistent storage",
      ],
      performanceHits: [
        "Zustand persistent store configured for fast offline caching of lesson assets.",
      ],
      futureRoadmap: [
        "Add multi-language support (Spanish, Tagalog, Haitian Creole) for instructions.",
      ],
      capabilities: [
        "Native audio recording & evaluation using Whisper STT API.",
        "OpenAI Text-to-Speech (TTS) audio streaming at dynamic speeds.",
        "AI conversational tutor ('Ask Jòj') for home care scenarios.",
        "Zustand persistent state management for offline progress tracking.",
      ],
      responsibilities: [
        "Built native audio recording bridges connecting React Native UI to device microphones.",
        "Integrated OpenAI Whisper STT API for real-time pronunciation scoring.",
        "Created dynamic lesson modules for vocabulary, grammar, writing, and pronunciation.",
        "Configured Zustand persistent store for offline module caching.",
      ],
      learnings: [
        "Handling low-latency audio capture and AI voice synthesis in React Native.",
        "Designing specialized EdTech micro-learning modules for healthcare workers.",
      ],
      screenshots: [],
    },
  },
];

// Helper functions for modular access
export const getFeaturedProjects = () =>
  portfolioItems.filter((item) => item.isFeatured || item.projectData?.isFeatured);

export const getAllProjects = () => portfolioItems;

export const getProjectById = (id) =>
  portfolioItems.find(
    (item) =>
      (item.id || "").toLowerCase() === (id || "").toLowerCase() ||
      (item.title || "").toLowerCase().replace(/\s+/g, "-") === (id || "").toLowerCase()
  );

export default portfolioItems;
