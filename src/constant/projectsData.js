import EngageAi from "../assets/images/projects/EngageAi.webp";
import Reblding from "../assets/images/projects/Reblding.webp";
import Kaboodle from "../assets/images/projects/Kaboodle.webp";
import futureagi from "../assets/images/projects/futureagi.webp";
import miseit from "../assets/images/projects/miseit.webp";
import Heartbeat_Design from "../assets/images/projects/Heartbeat_Design.webp";
import PVDiagnostics from "../assets/images/projects/PVDiagnostics.webp";
import playground_api from "../assets/images/projects/playground_api.webp";
import limelightnova from "../assets/images/projects/limelightnova.webp";

export const portfolioItems = [
  {
    id: "playground-api",
    isFeatured: true,
    status: "Live",
    category: "AI Platforms",
    aliasName: "Stateful Mock REST & GraphQL Sandbox",
    image: playground_api,
    alt: "Playground API",
    title: "Playground API",
    description:
      "A free, stateful mock REST & GraphQL API sandbox engineered for frontend prototyping, automated E2E testing (Cypress/Playwright), and AI coding agents with zero database setup.",
    action: "See More",
    link: "https://playground.nileslabs.com",
    projectData: {
      id: "playground-api",
      name: "Playground API",
      aliasName: "Stateful Mock REST & GraphQL Sandbox",
      isFeatured: true,
      status: "Live",
      category: "AI Platforms",
      role: "Full Stack Architect & Developer",
      duration: "2026",
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "GraphQL / GraphiQL",
        "REST API",
        "JWT Authentication",
        "Web Crypto API",
        "Node.js",
        "Zod",
        "Lucide Icons",
      ],
      description:
        "A free, stateful mock REST and GraphQL backend engine designed for web & mobile developers, QA engineers, and AI coding copilots. Unlike traditional fake APIs that only echo mock payloads without persisting changes, Playground API provides an isolated, zero-login virtual session overlay that retains real CRUD mutations (POST, PUT, PATCH, DELETE) per visitor across browser reloads without altering global baseline records.",
      businessProblem:
        "Frontend developers, QA test automation suites (Playwright/Cypress), and AI coding agents frequently hit roadblocks when prototyping without a real backend. Legacy mock backends discard mutations immediately, cannot simulate JWT authentication token refresh cycles, lack network latency emulation, and share state across all public users. Playground API solves this with zero-setup, per-visitor virtual session isolation, network delay toggling, dynamic custom collections, and unified REST/GraphQL query interfaces.",
      userRoles: [
        "Frontend Engineers (Rapid CRUD prototyping, take-home coding challenges, React/Next.js/Flutter integrations)",
        "QA & Test Automation Engineers (Deterministic E2E test runs with X-Playground-Identity, network delay, and 500 error boundary simulations)",
        "AI Coding Agents & Copilots (Machine-readable /llms.txt specs, zero API key barriers, real-time mock data generation)",
        "Educators & Bootcamps (Multi-student isolated sandboxes with zero database setup or student data collision)",
      ],
      security: [
        "Zero-login anonymous session isolation preventing multi-tenant data bleed",
        "Simulated JWT authentication loops with Bearer token header verification and automatic token expiry",
        "Sanitized JSON schema validation and payload throttling to prevent denial-of-service abuse",
      ],
      performanceHits: [
        "Architected in-memory virtual state overlay engine allowing millisecond-level CRUD persistence without disk/database I/O overhead.",
        "Optimized bundle size with modular dynamic imports and AVIF/WebP image optimizations across the interactive API documentation and GraphiQL playground.",
      ],
      futureRoadmap: [
        "Add real-time WebSocket and SSE event stream mock endpoints.",
        "Support automated OpenAPI 3.0 / Swagger schema export and import.",
        "Implement custom mock data generator using local LLM inference.",
      ],
      capabilities: [
        "Real CRUD State Persistence across POST, PUT, PATCH, and DELETE operations in an isolated session overlay.",
        "Unified REST (/api/v1/...) and GraphQL (/api/v1/graphql) gateway with interactive GraphiQL IDE.",
        "Simulated JWT Auth cycles with /auth/login, /auth/refresh, and protected Bearer token profile endpoints.",
        "Network Delay & Error Boundary Simulation via ?_delay=1500, ?_status=500, and X-Simulate-Delay headers.",
        "Dynamic Custom Collections created on the fly (e.g., /custom/products, /custom/orders).",
        "Machine-readable AI specifications at /llms.txt and /llms-full.txt with TypeScript typings.",
        "Interactive API Studio and sandbox session quota & snapshot export/import.",
      ],
      responsibilities: [
        "Designed and built the full Next.js full-stack application architecture, REST API routes, and GraphQL schema handlers.",
        "Implemented the isolated session state overlay engine enabling persistent CRUD mutations per visitor.",
        "Constructed the interactive documentation UI, API Studio, code snippet copy utilities, and GraphiQL explorer.",
        "Configured simulated JWT authentication flows with protected routes and Bearer token verification.",
        "Authored comprehensive machine-readable /llms.txt documentation for seamless AI copilot integration.",
      ],
      learnings: [
        "Architecting virtual session isolation mechanisms for high-throughput public developer tools.",
        "Unifying REST and GraphQL runtime execution engines within modern Next.js serverless route handlers.",
        "Designing high-performance developer documentation interfaces with interactive playground consoles.",
      ],
      screenshots: [
        {
          url: "/projects-details/playground-api/01.avif",
          caption:
            "Playground API - Free Stateful Mock REST & GraphQL Backend Hero & Live Session Sandbox",
          type: "desktop",
        },
        {
          url: "/projects-details/playground-api/02.avif",
          caption:
            "Playground API - The Statefulness Problem: Traditional Mock APIs vs Virtual Session Overlay",
          type: "desktop",
        },
        {
          url: "/projects-details/playground-api/03.avif",
          caption:
            "Playground API - 3-Step Architecture & Workflow (Zero Configuration Prototyping)",
          type: "desktop",
        },
        {
          url: "/projects-details/playground-api/04.avif",
          caption:
            "Playground API - Target Use Cases: Frontend Devs, QA Engineers, AI Agents & Educators",
          type: "desktop",
        },
        {
          url: "/projects-details/playground-api/05.avif",
          caption:
            "Playground API - Developer Superpowers: Persistence, Latency Simulation, JWT Auth & Custom Collections",
          type: "desktop",
        },
        {
          url: "/projects-details/playground-api/06.avif",
          caption: "Playground API - Interactive API Studio & Real-time Request Runner",
          type: "desktop",
        },
        {
          url: "/projects-details/playground-api/07.avif",
          caption: "Playground API - Comprehensive REST Endpoints Documentation & Code Snippets",
          type: "desktop",
        },
        {
          url: "/projects-details/playground-api/08.avif",
          caption: "Playground API - Live Sandbox Session Quota, State Inspector & Reset Engine",
          type: "desktop",
        },
        {
          url: "/projects-details/playground-api/09.avif",
          caption: "Playground API - GraphQL Playground & Schema Explorer",
          type: "desktop",
        },
        {
          url: "/projects-details/playground-api/10.avif",
          caption: "Playground API - Dynamic Custom Collections & Snapshot Export/Import",
          type: "desktop",
        },
      ],
    },
  },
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
      duration: "",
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
        {
          url: "/projects-details/futureagi/01.avif",
          caption: "Future AGI - Agent Evaluation Playground & Benchmark",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/02.avif",
          caption: "Future AGI - Prompt Execution Graph & Node Tracing",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/03.avif",
          caption: "Future AGI - Dataset Construction & Automated Grading Rules",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/04.avif",
          caption: "Future AGI - Multi-Model Latency & Performance Dashboard",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/05.avif",
          caption: "Future AGI - Prompt Improvement & Monaco Editor Schema Validation",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/06.avif",
          caption: "Future AGI - Real-Time LLM Token & Cost Tracing",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/07.avif",
          caption: "Future AGI - Dynamic Chart Analytics & Token Distribution",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/08.avif",
          caption: "Future AGI - Batch Evaluation Grid & Ag-Grid Metrics",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/09.avif",
          caption: "Future AGI - Workspace Permissions & Member Roles",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/10.avif",
          caption: "Future AGI - Prompt Diffing & Version Comparison",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/11.avif",
          caption: "Future AGI - Evaluation Test Run Summary & Pass/Fail Metrics",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/12.avif",
          caption: "Future AGI - Dataset Column Mapping & Export Utility",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/13.avif",
          caption: "Future AGI - Custom Grader Configuration Sandbox",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/14.avif",
          caption: "Future AGI - Feedback Overlay & Annotation Tool",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/15.avif",
          caption: "Future AGI - API Key Management & Provider Tokens",
          type: "desktop",
        },
        {
          url: "/projects-details/futureagi/16.avif",
          caption: "Future AGI - Enterprise Dashboard Overview",
          type: "desktop",
        },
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
      duration: "",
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
      duration: "",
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
        {
          url: "/projects-details/miseit-ai/01.avif",
          caption: "MiseIt AI - Web Dashboard & Kitchen SOP Overview",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/02.avif",
          caption: "MiseIt AI - Google Gemini Recipe & Ingredient Query Assistant",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/03.avif",
          caption: "MiseIt AI - Food Prep Safety Checklists & Compliance Logs",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/04.avif",
          caption: "MiseIt AI - Staff Shift Scheduling & Role Assignments",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/05.avif",
          caption: "MiseIt AI - Digital SOP Document Upload & RAG Indexing",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/06.avif",
          caption: "MiseIt AI - Multi-Location Restaurant Management",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/07.avif",
          caption: "MiseIt AI - Recipe Step-by-Step Execution Guide",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/08.avif",
          caption: "MiseIt AI - Kitchen Inventory & Wastage Monitoring",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/09.avif",
          caption: "MiseIt AI - Enterprise Billing & Stripe Integration",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/10.avif",
          caption: "MiseIt AI - Role-Based Permission Access Control",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/11.avif",
          caption: "MiseIt AI - Shift Swap & Staff Notification Feed",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/12.avif",
          caption: "MiseIt AI - Temperature & Food Safety Compliance Report",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/13.avif",
          caption: "MiseIt AI - Franchise Analytics & Outlet Performance",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/14.avif",
          caption: "MiseIt AI - Managerial Audit & Log Trail",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/15.avif",
          caption: "MiseIt AI - Automated Safety Flag Inspector",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/16.avif",
          caption: "MiseIt AI - System Settings & User Permissions",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/17.avif",
          caption: "MiseIt AI - Web Platform Command Center",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/18.avif",
          caption: "MiseIt AI - Chef Recipe Companion & Instant Query",
          type: "desktop",
        },
        {
          url: "/projects-details/miseit-ai/19.avif",
          caption: "MiseIt AI Mobile App - Kitchen Staff Shift Schedule & Clock-In",
          type: "mobile",
        },
        {
          url: "/projects-details/miseit-ai/20.avif",
          caption: "MiseIt AI Mobile App - Quick Safety Audit & Checklist",
          type: "mobile",
        },
        {
          url: "/projects-details/miseit-ai/21.avif",
          caption: "MiseIt AI Mobile App - Live Recipe Prep Instructions",
          type: "mobile",
        },
        {
          url: "/projects-details/miseit-ai/22.avif",
          caption: "MiseIt AI Mobile App - Manager Urgent Alerts & Push Feed",
          type: "mobile",
        },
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
      duration: "",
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
        {
          url: "/projects-details/pv-diagnostics/01.avif",
          caption: "PV Diagnostics - Solar Farm Geospatial Interactive Mapping",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/02.avif",
          caption: "PV Diagnostics - Electroluminescence (EL) Thermal Module Analysis",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/03.avif",
          caption: "PV Diagnostics - High-Performance Virtualized Solar Module Table",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/04.avif",
          caption: "PV Diagnostics - Power Degradation Chart (Highcharts/ApexCharts)",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/05.avif",
          caption: "PV Diagnostics - Defect Mapping & Spatial Coordinate Inspection",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/06.avif",
          caption: "PV Diagnostics - Inspection Log Export & JSZip Downloader",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/07.avif",
          caption: "PV Diagnostics - Solar Array String Performance Metrics",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/08.avif",
          caption: "PV Diagnostics - Field Inspection Quality Assurance Filter",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/09.avif",
          caption: "PV Diagnostics - Solar Farm Zone Diagnostics Overview",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/10.avif",
          caption: "PV Diagnostics - Inverter & String Voltage Diagnostics",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/11.avif",
          caption: "PV Diagnostics - Historical Degradation Timeline Comparison",
          type: "desktop",
        },
        {
          url: "/projects-details/pv-diagnostics/12.avif",
          caption: "PV Diagnostics - Field Engineer Mobile GIS Module Inspector",
          type: "mobile",
        },
        {
          url: "/projects-details/pv-diagnostics/13.avif",
          caption: "PV Diagnostics - Full Solar Farm QA Command Center",
          type: "desktop",
        },
      ],
    },
  },
  {
    id: "meds15",
    isFeatured: false,
    status: "Case Study",
    category: "Healthcare & ERP",
    aliasName: "astro_erp / Pharmacy ERP",
    image: "/projects-details/meds15/01.avif",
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
      duration: "",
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
      screenshots: [
        {
          url: "/projects-details/meds15/01.avif",
          caption: "Meds15 (Pharmacy ERP) - Executive Dashboard & Store Overview",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/02.avif",
          caption: "Meds15 (Pharmacy ERP) - Point of Sale (POS) & Checkout Interface",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/03.avif",
          caption: "Meds15 (Pharmacy ERP) - Real-Time Inventory & Stock Alerts",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/04.avif",
          caption: "Meds15 (Pharmacy ERP) - Expiration Tracking & Automated Flags",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/05.avif",
          caption: "Meds15 (Pharmacy ERP) - Multi-Tenant Admin Subscription Portal",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/06.avif",
          caption: "Meds15 (Pharmacy ERP) - Change Plan & Tier Upgrade/Downgrade Workflow",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/07.avif",
          caption: "Meds15 (Pharmacy ERP) - Binary Invoice Decoding & PDF Viewer",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/08.avif",
          caption: "Meds15 (Pharmacy ERP) - Ag-Grid Financial Reports & Sales Ledgers",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/09.avif",
          caption: "Meds15 (Pharmacy ERP) - Prescription Verification & Patient History",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/10.avif",
          caption: "Meds15 (Pharmacy ERP) - Supplier Order Management & Reorder Points",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/11.avif",
          caption: "Meds15 (Pharmacy ERP) - Tenant Onboarding & Phone Validation Form",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/12.avif",
          caption: "Meds15 (Pharmacy ERP) - Multi-Store Billing & Transaction Audit",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/13.avif",
          caption: "Meds15 (Pharmacy ERP) - Daily Sales Summary & Analytics",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/14.avif",
          caption: "Meds15 (Pharmacy ERP) - Product Catalog & Barcode Scanner Integration",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/15.avif",
          caption: "Meds15 (Pharmacy ERP) - Role-Based Access Controls & Cashier Logs",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/16.avif",
          caption: "Meds15 (Pharmacy ERP) - Tax & Discount Configuration Engine",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/17.avif",
          caption: "Meds15 (Pharmacy ERP) - Customer Profile & Purchase History",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/18.avif",
          caption: "Meds15 (Pharmacy ERP) - Auto-Renewal & Payment Settings",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/19.avif",
          caption: "Meds15 (Pharmacy ERP) - System Health & Audit Logging",
          type: "desktop",
        },
        {
          url: "/projects-details/meds15/20.avif",
          caption: "Meds15 (Pharmacy ERP) - Comprehensive Operations Overview",
          type: "desktop",
        },
      ],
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
      duration: "",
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
        {
          url: Heartbeat_Design,
          caption: "Heartbeat Design IVF Clinic & Embryology Management System",
        },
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
      duration: "",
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
      duration: "",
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
      futureRoadmap: ["Add multimodal video generation tools using Runway & Sora APIs."],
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
      screenshots: [{ url: Kaboodle, caption: "Kaboodle AI Multi-Model Aggregator & Chat Portal" }],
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
      duration: "",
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
        {
          url: "/projects-details/reblding/01.avif",
          caption: "REBLDING - Construction Marketplace & Bid Management Portal",
          type: "desktop",
        },
        {
          url: "/projects-details/reblding/02.avif",
          caption: "REBLDING - Stripe Escrow Payment Hold & Milestone Tracker",
          type: "desktop",
        },
        {
          url: "/projects-details/reblding/03.avif",
          caption: "REBLDING - Project Manager Real-Time Dispatch & Map Matching",
          type: "desktop",
        },
        {
          url: "/projects-details/reblding/04.avif",
          caption: "REBLDING - Property Owner Bidding & Proposal Review",
          type: "desktop",
        },
        {
          url: "/projects-details/reblding/05.avif",
          caption: "REBLDING - Escrow Release Validator & Financial Dashboard",
          type: "desktop",
        },
        {
          url: "/projects-details/reblding/06.avif",
          caption: "REBLDING - Contractor Live Lead Synchronizer & Polling Feed",
          type: "desktop",
        },
        {
          url: "/projects-details/reblding/07.avif",
          caption: "REBLDING - Construction Milestone Schedule & Deliverables",
          type: "desktop",
        },
        {
          url: "/projects-details/reblding/08.avif",
          caption: "REBLDING - Verified Project Manager Rating & Dispatch List",
          type: "desktop",
        },
        {
          url: "/projects-details/reblding/09.avif",
          caption: "REBLDING - Contract Agreement Drafting & Client Approval",
          type: "desktop",
        },
        {
          url: "/projects-details/reblding/10.avif",
          caption: "REBLDING - Project Budget Breakdown & Disbursement Audit",
          type: "desktop",
        },
        {
          url: "/projects-details/reblding/11.avif",
          caption: "REBLDING - Platform Dashboard Overview",
          type: "desktop",
        },
      ],
    },
  },
  {
    id: "mentel-app",
    isFeatured: false,
    status: "Case Study",
    category: "Healthcare & ERP",
    aliasName: "",
    image: "/projects-details/mentel-app/01.avif",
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
      duration: "",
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
      futureRoadmap: ["Integrate WebRTC HD video calling directly inside the chat interface."],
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
      screenshots: [
        {
          url: "/projects-details/mentel-app/01.avif",
          caption: "MenTel App - Patient Consultation Portal & Therapist Chat",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/02.avif",
          caption: "MenTel App - Real-Time WebSocket Messaging (SockJS/STOMP)",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/03.avif",
          caption: "MenTel App - Patient Mood Tracking & Recharts Analytics",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/04.avif",
          caption: "MenTel App - Provider Directory & Specialty Filters (Geoapify)",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/05.avif",
          caption: "MenTel App - Appointment Booking & Session Scheduler",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/06.avif",
          caption: "MenTel App - Infinite-Scroll Patient Notification History",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/07.avif",
          caption: "MenTel App - Clinician Dashboard & Active Case Files",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/08.avif",
          caption: "MenTel App - Direct Booking Confirmation Modal",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/09.avif",
          caption: "MenTel App - Detailed Provider Profile & Reviews",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/10.avif",
          caption: "MenTel App - Secure Patient Authentication & Onboarding",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/11.avif",
          caption: "MenTel App - Patient Management & Record Audit",
          type: "desktop",
        },
        {
          url: "/projects-details/mentel-app/12.avif",
          caption: "MenTel App - Clinical Session Notes & Prescriptions",
          type: "mobile",
        },
        {
          url: "/projects-details/mentel-app/13.avif",
          caption: "MenTel App - Telehealth Platform Summary",
          type: "mobile",
        },
      ],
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
      duration: "",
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
      futureRoadmap: ["Add geofencing alerts for entry/exit into restricted work zones."],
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
      duration: "",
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
  {
    id: "limelightnova",
    isFeatured: false,
    status: "Live",
    category: "AI Platforms",
    aliasName: "VIP Luxury Sourcing & AI Concierge",
    image: limelightnova,
    alt: "Limelight Nova",
    title: "Limelight Nova",
    description:
      "An AI-powered luxury fashion concierge and global sourcing operations platform featuring WhatsApp request automation, multi-currency master catalog, and visual image AI search.",
    action: "See More",
    link: "https://limelightnova.com",
    projectData: {
      id: "limelightnova",
      name: "Limelight Nova",
      aliasName: "VIP Luxury Sourcing & AI Concierge Platform",
      isFeatured: false,
      status: "Live",
      category: "AI Platforms",
      role: "Full Stack Engineer",
      duration: "2025 - 2026",
      tech: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "TanStack Query",
        "Wouter",
        "Node.js",
        "Axios",
        "WhatsApp Business API",
        "AWS S3",
        "Python / FastAPI",
        "Computer Vision / Image AI",
        "RAG / LangChain",
      ],
      description:
        "A multi-tenant enterprise VIP fashion concierge and luxury sourcing platform designed for global personal shoppers, high-net-worth clients, luxury suppliers, and AI agents. The platform powers end-to-end luxury item procurement (Hermès, Chanel, Rolex, etc.), live WhatsApp concierge request routing, dynamic colour & material taxonomies, multi-currency price indexing (GBP/EUR/USD), and Aelita AI generative assistant and visual search tools.",
      businessProblem:
        "High-end luxury personal shoppers handle hundreds of rapid customer inquiries via WhatsApp with unstructured requests, demanding real-time supplier inventory lookups, rare handbag visual identification, multi-currency margin calculations, and authentications. Limelight Nova streamlines this through integrated WhatsApp webhook bridges, visual AI image recognition, and role-based concierge CRM pipelines.",
      userRoles: [
        "SuperAdmin (Unrestricted operational control, system settings, AI training oversight, multi-tenant configs)",
        "Admin / Concierge Manager (Daily item sourcing, supplier communications, client order pipelines, marketing calendar)",
        "Client (Private VIP luxury showroom catalog, master product inquiry, favorites list)",
        "DataEntry (Catalog updates, master product serials, colour & material mapping)",
      ],
      security: [
        "Strict Role-Based Access Control (RBAC) with dynamic frontend route guards across 5 distinct user roles",
        "JWT Bearer token authentication with automatic expiry interceptors and secure session cleanup",
        "AWS S3 presigned asset pipeline ensuring secure upload and delivery of high-res luxury product media",
      ],
      performanceHits: [
        "Integrated TanStack Query client caching to eliminate redundant supplier and product catalog network requests.",
        "Optimized high-resolution luxury photoshoot media delivery using responsive AVIF/WebP image transforms and S3 CDN caching.",
      ],
      futureRoadmap: [
        "Integrate automated blockchain-backed certificate of authenticity verification.",
        "Deploy real-time luxury price fluctuation and secondary market valuation predictor.",
      ],
      capabilities: [
        "Master Product Directory with specs, serial authentications, and price histories in GBP/EUR/USD.",
        "Colour & Material Catalog management for bespoke luxury leather and hardware variants.",
        "Two-way WhatsApp Concierge Automation with real-time media ingestion and message threads.",
        "Aelita LN AI Knowledge Bank & RAG assistant for automated luxury sourcing guidance.",
        "Image AI Visual Search microservice for visual handbag and watch model detection.",
        "Supplier CRM and supplier-specific stock mapping with markup margin calculators.",
        "Marketing Hub managing luxury photoshoots, content calendars, newsletters, and private showroom events.",
      ],
      responsibilities: [
        "Developed core dashboard modules, luxury product catalog views, and master product detail interfaces.",
        "Implemented the Role-Based Access Control (RBAC) routing guard system with dynamic permissions.",
        "Connected frontend components to backend REST endpoints with Axios interceptors and TanStack Query.",
        "Built WhatsApp client request messaging feeds and interactive chat communication tools.",
        "Integrated the Aelita AI chat interface, knowledge center, and visual Image AI search modules.",
      ],
      learnings: [
        "Designing high-performance, aesthetically refined luxury e-commerce and concierge platforms.",
        "Architecting multi-tier role-based routing systems in modern React & TypeScript applications.",
        "Integrating generative AI RAG workflows and visual search pipelines into production operational CRMs.",
      ],
      screenshots: [
        {
          url: "/projects-details/limelightnova/01.avif",
          caption: "Limelight Nova - Sign In & Secure Authentication Gateway",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/02.avif",
          caption:
            "Limelight Nova - Operations Dashboard with Live Sourcing KPIs & Inventory Counters",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/03.avif",
          caption: "Limelight Nova - Luxury Master Product Catalog & Multi-Currency Pricing",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/04.avif",
          caption: "Limelight Nova - Luxury Product Details & Authentication Specs",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/05.avif",
          caption: "Limelight Nova - WhatsApp VIP Client Request Feed & Message Threads",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/06.avif",
          caption: "Limelight Nova - Global Luxury Supplier Directory & Sourcing Management",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/07.avif",
          caption: "Limelight Nova - Supplier Product Catalog & Inventory Mapping",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/08.avif",
          caption: "Limelight Nova - VIP Client CRM & Customer Relationship Management",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/09.avif",
          caption: "Limelight Nova - Luxury Order Procurement & Sourcing Pipeline",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/10.avif",
          caption: "Limelight Nova - Aelita LN AI Knowledge Bank & Concierge RAG Engine",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/11.avif",
          caption: "Limelight Nova - Image AI Visual Search for Luxury Product Identification",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/12.avif",
          caption: "Limelight Nova - Luxury Colour & Material Catalog Taxonomy",
          type: "desktop",
        },
        {
          url: "/projects-details/limelightnova/13.avif",
          caption: "Limelight Nova - Role-Based Access Control & System Settings",
          type: "desktop",
        },
      ],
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
