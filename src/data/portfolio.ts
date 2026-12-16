import cppLogo from '../assets/logos/cpp.svg';
import cssLogo from '../assets/logos/css.svg';
import githubLogo from '../assets/logos/github.svg';
import htmlLogo from '../assets/logos/html.svg';
import nodejsLogo from '../assets/logos/nodejs.svg';
import pythonLogo from '../assets/logos/python.svg';
import reactLogo from '../assets/logos/react.svg';
import jsLogo from '../assets/logos/js.svg';
import vscodeLogo from '../assets/logos/vscode.svg';
import tailwindLogo from '../assets/logos/tailwind.svg';
import linkedinLogo from '../assets/logos/linkedin.svg';
import mailLogo from '../assets/logos/mail.svg';
import resumeLogo from '../assets/logos/resume.png';
import svelteLogo from '../assets/logos/svelte.svg';
import resumePdf from '../assets/saikiran_resume.pdf';
import viteLogo from '../assets/logos/vite.svg';
import profilePicture from '../assets/profile/profile.jpg';
import iitPkdLogo from '../assets/organizations/iit-pkd.jpg';
import sriChaitanyaLogo from '../assets/organizations/sri-chaitanya.jpg';
import davBdlLogo from '../assets/organizations/dav-bdl.png';
import iacLogo from '../assets/organizations/iac-logo.webp';
import iarCellLogo from '../assets/organizations/iar-cell.jpg';
import vehantLogo from '../assets/organizations/vehant.webp';
import { newProjects } from './projects';

// Project images
// Project 3: Fin Voice images
import finVoiceImg1 from '../assets/projects ss/project3/p1.png';
import finVoiceImg2 from '../assets/projects ss/project3/p2.png';
import finVoiceImg3 from '../assets/projects ss/project3/p3.png';
import finVoiceImg4 from '../assets/projects ss/project3/p4.png';
import finVoiceImg5 from '../assets/projects ss/project3/p5.png';
import finVoiceImg6 from '../assets/projects ss/project3/p6.png';
import finVoiceImg7 from '../assets/projects ss/project3/p7.png';

// Project 4: HMS images
import hmsImg1 from '../assets/projects ss/project4/a.png';
import hmsImg2 from '../assets/projects ss/project4/assess patient 1.png';
import hmsImg3 from '../assets/projects ss/project4/bill management.png';
import hmsImg4 from '../assets/projects ss/project4/bills.png';
import hmsImg5 from '../assets/projects ss/project4/diagnosis.png';
import hmsImg6 from '../assets/projects ss/project4/feedback.png';
import hmsImg7 from '../assets/projects ss/project4/lab repors order.png';
import hmsImg8 from '../assets/projects ss/project4/support.png';
import hmsImg9 from '../assets/projects ss/project4/vitals monitor.png';

// Project 9: Rubiks Cube Solver images
import rubiksImg1 from '../assets/projects ss/project9/rb1.png';
import rubiksImg2 from '../assets/projects ss/project9/rb2.png';
import rubiksImg3 from '../assets/projects ss/project9/rb3.png';
import rubiksImg4 from '../assets/projects ss/project9/rb4.png';

// Project 8: Lumina CRM images
import luminaImg1 from '../assets/projects ss/project8/Screenshot 2026-02-07 114817.png';
import luminaImg2 from '../assets/projects ss/project8/Screenshot 2026-02-07 131107.png';
import luminaImg3 from '../assets/projects ss/project8/Screenshot 2026-02-07 131123.png';
import luminaImg4 from '../assets/projects ss/project8/Screenshot 2026-02-07 131148.png';
import luminaImg5 from '../assets/projects ss/project8/supabase-schema-vrqbatdytpuflgewhcnk.png';

// Planora screenshots
import planoraEditor from '../assets/projects ss/planora/planora-floor-editor.webp';
import planoraOverview from '../assets/projects ss/planora/planora-overview.webp';
import planoraExport from '../assets/projects ss/planora/planora-export.webp';
import planoraIsometric from '../assets/projects ss/planora/planora-isometric.webp';

// Project 1: Nescafe IITPKD images
import nescafeImg1 from '../assets/projects ss/project1/1.png';
import nescafeImg2 from '../assets/projects ss/project1/2.jpeg';
import nescafeImg3 from '../assets/projects ss/project1/Screenshot 2026-05-19 153527.png';
import nescafeImg4 from '../assets/projects ss/project1/Screenshot 2026-05-19 153615.png';
import nescafeImg5 from '../assets/projects ss/project1/Screenshot 2026-05-19 153900.png';
import nescafeImg6 from '../assets/projects ss/project1/WhatsApp Image 2026-05-19 at 15.42.42.jpeg';
import nescafeImg7 from '../assets/projects ss/project1/WhatsApp Image 2026-05-19 at 15.42.53.jpeg';
import nescafeImg8 from '../assets/projects ss/project1/WhatsApp Image 2026-05-19 at 15.42.59.jpeg';
import nescafeImg9 from '../assets/projects ss/project1/WhatsApp Image 2026-05-19 at 15.43.07.jpeg';

// Technology logos map
export const technologyLogos: Record<string, string> = {
    'React': reactLogo,
    'TypeScript': jsLogo, // Using JS logo as fallback
    'Vite': viteLogo,
    'JavaScript': jsLogo,
    'Svelte': svelteLogo,
    'CSS3': cssLogo,
    'HTML5': htmlLogo,
    'Node.js': nodejsLogo,
    'C++': cppLogo,
    'Python': pythonLogo,
    'GitHub': githubLogo,
    'VS Code': vscodeLogo,
    'Tailwind': tailwindLogo,
};

export const portfolioData = {
    personal: {
        name: "Sai Kiran Vullengala",
        title: "Full-stack dev. Occasional bug whisperer.",
        location: "IIT Palakkad, India",
        email: "saikiranvullengala@gmail.com",
        about: "I'm Sai Kiran — 3rd year B.Tech Data Science & Engineering at IIT Palakkad (CGPA: 8.2). I've interned as an SDE at Vehant Technologies, and I build full-stack apps, data pipelines, AI-powered tools, and whatever idea won't leave me alone at 2 AM.",
        aboutSection: {
            title: "About Me",
            description: [
                "I'm Sai Kiran, a 3rd year B.Tech Data Science & Engineering student at IIT Palakkad (CGPA: 8.2). I build full-stack apps, data pipelines, AI-powered tools, and whatever idea won't leave me alone at 2 AM.",
                "So far that's meant: an SDE internship at Vehant Technologies where I built X-ray data pipelines and a synthetic scan generation system, plus a Hospital Management System with automated PostgreSQL billing and real-time room tracking, a 2D interior design platform with CAD-like tools and live cost estimation, a campus ordering system with Supabase Realtime and Razorpay, and FinVoice: a voice-first AI banking assistant built with the Gemini Live API that understands English, Hindi, and Telugu. All from scratch. All full-stack.",
                "I lead the tech team at IAR Cell, building a platform that serves 2,000+ alumni. I've competed at India's largest agentic AI hackathon. I've solved 270+ LeetCode problems in C++ and I'm the kind of person who gets stuck on a bug for 3 hours, sleeps on it, fixes it in 10 minutes the next morning, and feels unreasonably happy about it.",
                "Curious about everything — tech, design, data, how things work, why things break. Always building something. Open to SWE / Data Engineering opportunities in 2027."
            ],
            get stats(): { label: string; value: string }[] {
                return [
                    { label: "Experience", value: "2+ Years" },
                    { label: "Projects", value: String(portfolioData.projects.length) },
                    { label: "LeetCode", value: "270+" }
                ];
            },
            profileImage: profilePicture
        },
        links: {
            github: "https://github.com/kiran-8287",
            linkedin: "https://www.linkedin.com/in/saikiran-vullengala",
            resume: resumePdf,
            email: "mailto:saikiranvullengala@gmail.com"
        },
        icons: {
            linkedin: linkedinLogo,
            email: mailLogo,
            resume: resumeLogo,
            github: githubLogo
        },
        typingText: [
            "Building whatever refuses to stay inside my head.",
            "Ideas → Code → Deploy → Repeat.",
            "Student by enrollment, engineer by obsession.",
            "Powered by curiosity and side projects.",
            "Always one side project away from sleep deprivation.",
            "I treat \"what if...\" as a project requirement.",
            "Engineering ideas into reality, one commit at a time.",
            "Building products where software meets intelligence."
        ],
        badge: {
            label: "Student at IIT Palakkad",
            icon: iitPkdLogo
        },
        avatar: profilePicture,
    },
    experience: [
        {
            id: "vehant",
            title: "Vehant Technologies",
            role: "SDE Intern",
            location: "India",
            period: "Jun 2026 - Jul 2026",
            description: "Built and debugged a Node.js and Python data pipeline that parses proprietary .dump.pgm and .tip X-ray formats, extracts dual-energy pixel data, and generates 16-bit PNG and NumPy outputs for downstream processing. Developed a full-stack synthetic X-ray scan generation system using React, TypeScript, Node.js, Express.js, and Docker, supporting bulk ingestion, library management, interactive bag-region editing, and automated scan generation. Engineered a worker-pool processing system with batched task dispatch, concurrency control, and polygon-based collision detection, cutting process-spawn overhead by up to 90%.",
            image: vehantLogo
        },
        {
            id: "iar",
            title: "IAR Cell at IIT Palakkad",
            role: "Technical Team Lead",
            location: "Palakkad, India",
            period: "May 2026 - Present",
            description: "Leading a 4-member engineering team developing production features for the IIT Palakkad IAR Cell website, serving 2,000+ alumni records across public and authenticated portals. Built a React/Vite admin dashboard with full CRUD, global search, multi-field filtering, pagination, bulk operations, and CSV/Excel/PDF exports, plus Express + Firebase REST APIs with token-based authentication, role-based access, and cursor-based pagination.",
            image: iarCellLogo
        },
        {
            id: "iac",
            title: "Industry Academia Conclave at IIT Palakkad",
            role: "Official Front End Developer",
            location: "Palakkad, India",
            period: "Nov 2024 - Nov 2024",
            description: "Manage the event website and solve problems as they arise. An event that brings together industry leaders, innovators, researchers, and students to interact and explore real-world challenges.",
            image: iacLogo
        }
    ],
    education: [
        {
            id: "iit",
            institution: "Indian Institute of Technology, Palakkad",
            degree: "B.Tech in Data Science & Engineering",
            period: "2024 - 2028",
            location: "Palakkad, India",
            details: "CGPA: 8.2/10 • Relevant Coursework: Data Structures & Algorithms, DBMS (PostgreSQL), Object-Oriented Programming, Artificial Intelligence, Optimization, Computer Systems",
            image: iitPkdLogo
        },
        {
            id: "sri-chaitanya",
            institution: "Sri Chaitanya College of Education",
            degree: "MPC - Maths, Physics, Chemistry",
            period: "2022 - 2024",
            location: "Hyderabad, India",
            details: "XII Boards: 96.9%",
            image: sriChaitanyaLogo
        },
        {
            id: "dav",
            institution: "DAV BDL Public School",
            degree: "Secondary School Certificate",
            period: "2012 - 2022",
            location: "Hyderabad, India",
            details: "X Boards: 92% • GeoMap Quiz: Secured 7th rank among all schools participated from Hyderabad",
            image: davBdlLogo
        }
    ],
    skills: [
        { name: "HTML", logo: htmlLogo, category: "Frontend" },
        { name: "CSS", logo: cssLogo, category: "Frontend" },
        { name: "JavaScript", logo: jsLogo, category: "Frontend" },
        { name: "TypeScript", logo: jsLogo, category: "Frontend" },
        { name: "React", logo: reactLogo, category: "Frontend" },
        { name: "Tailwind", logo: tailwindLogo, category: "Frontend" },
        { name: "Python", logo: pythonLogo, category: "Languages" },
        { name: "C++", logo: cppLogo, category: "Languages" },
        { name: "Node.js", logo: nodejsLogo, category: "Backend" },
        { name: "GitHub", logo: githubLogo, category: "Tools" },
        { name: "VS Code", logo: vscodeLogo, category: "Tools" },
        { name: "Docker", logo: vscodeLogo, category: "Tools" },
    ],
    projects: [
        ...newProjects,
        {
            id: "nescafe-iitpkd",
            name: "Nescafe IITPKD",
            category: "Full-Stack Application",
            description: "A production-grade, serverless campus ordering system serving 1500+ users at IIT Palakkad, featuring a zero-trust payment verification pipeline and sub-500ms real-time kitchen status synchronization.",
            fullDescription: "Nescafe IITPKD is a production-ready, serverless, zero-trust ordering platform serving over 1500+ campus users at the Indian Institute of Technology Palakkad. Engineered for peak scalability, high availability, and ironclad transactional security, the system decouples critical business logic from the client to enforce server-side validation rules.\n\nKey Features & Engineering Highlights:\n\n• Secure Payment Lifecycle: Integrates the Razorpay payment gateway with a server-side cryptographic HMAC-SHA256 signature verification pipeline. This prevents client-side transaction tampering and payment spoofing, ensuring all incoming orders are authentic.\n\n• Database Engineering & Concurrency: Built on PostgreSQL with Supabase, leveraging pgSQL Stored Procedures and Transactions to guarantee snapshot consistency. Atomic inventory decrements eliminate product-overselling and double-purchase race conditions, while Row Level Security (RLS) policies secure data isolation.\n\n• ISP-Level Throttling Bypass Proxy: Implemented a custom reverse proxy inside Node.js/Express to tunnel database requests, successfully bypassing carrier-level blocking of standard Supabase domains and maintaining 100% platform uptime.\n\n• Real-Time Kitchen Coordination: Switched from heavy database polling to a WebSocket-based Change Data Capture (CDC) pipeline. Kitchen operators receive instant status updates with sub-500ms latency, vastly accelerating food preparation times.\n\n• High Performance & Architecture: Hosted using a serverless deployment model (Vercel serverless functions) with horizontal scalability. Implemented React lazy loading and query index optimizations, reducing initial page load bundles by 30%.",
            technologies: ["React", "Node.js", "PostgreSQL", "Tailwind", "JavaScript"],
            image: nescafeImg1,
            images: [nescafeImg1, nescafeImg2, nescafeImg3, nescafeImg4, nescafeImg5, nescafeImg6, nescafeImg7, nescafeImg8, nescafeImg9],
            status: "completed",
            links: {
                github: "https://github.com/kiran-8287/nescafe-iitpkd",
                demo: "https://nescafeiitpkd.vercel.app/"
            }
        },
        {
            id: "planora",
            name: "Planora",
            category: "2D Floor Planning",
            description: "Draw measured floor plans, furnish multiple floors, and export drawings at a chosen scale.",
            fullDescription: "Planora is a browser-based drafting studio for working from a blank plan or a furnished template. Draw connected walls, attach doors and windows, arrange furniture, and inspect dimensions and costs. Projects save in the browser and can be exported as editable Planora files for sharing or backup.",
            highlights: [
                "Draws connected walls and wall-hosted openings on an SVG canvas with snapping, dimension tools, metric or imperial units, and an isometric preview.",
                "Supports multiple floors, reference floor overlays, per-floor undo and redo, and estimates grouped by floor and room.",
                "Uses IndexedDB for the project library and keeps editing available offline after the app is cached.",
                "Exports scaled vector PDFs with configurable paper sizes, plus SVG, PNG, CSV estimates, and editable project files.",
            ],
            technologies: ["React", "TypeScript", "Vite", "SVG", "IndexedDB"],
            image: { src: planoraEditor, alt: "Planora editor showing a furnished apartment floor plan" },
            images: [
                { src: planoraEditor, alt: "Planora drafting canvas, furniture library, and floor inspector for a sample apartment" },
                { src: planoraOverview, alt: "Planora home page with an interactive floor plan preview" },
                { src: planoraIsometric, alt: "Isometric preview of the furnished sample apartment" },
                { src: planoraExport, alt: "Planora export dialog with vector PDF, floor scope, paper size, and drawing scale options" },
            ],
            status: "completed",
            links: {
                github: "https://github.com/kiran-8287/planora",
                demo: "https://kiran-8287.github.io/planora/"
            }
        },
        {
            id: "fin-voice",
            name: "Fin Voice",
            category: "AI & Machine Learning",
            description: "Developed FinVoice, an AI-powered multilingual voice banking assistant enabling users to manage accounts, execute payments, and access market insights via natural language in English, Hindi, or Telugu using Google Gemini Live API integration.",
            fullDescription: "FinVoice is an innovative AI-powered voice banking assistant that revolutionizes how users interact with their financial accounts. Built with React and TypeScript, it leverages Google's Gemini Live API to provide seamless multilingual support across English, Hindi, and Telugu. Users can perform complex banking operations through natural voice commands, including account management, payment execution, and real-time market insights. The application features offline-first architecture using Dexie.js for local data persistence, ensuring smooth performance even with intermittent connectivity.",
            technologies: ["React", "TypeScript", "Vite", "dexie"],
            image: finVoiceImg1,
            images: [finVoiceImg1, finVoiceImg2, finVoiceImg3, finVoiceImg4, finVoiceImg5, finVoiceImg6, finVoiceImg7],
            status: "completed",
            links: {
                github: "https://github.com/kiran-8287/Fin-Voice"
            }
        },
        {
            id: "aarogya-hms",
            name: "Aarogya HMS",
            category: "Full-Stack Application",
            description: "A production-grade, full-stack Hospital Management System developed as a DBMS course semester project. It digitizes the patient journey from triage to discharge, featuring automated clinical billing triggers and real-time overbooking protection locks.",
            fullDescription: "Aarogya HMS is a production-grade, full-stack Hospital Management System built from scratch as our Database Management Systems (DBMS) course semester project. Decoupling critical business logic from the client, the application enforces transactional integrity and strict constraints directly at the PostgreSQL database level.\n\nKey Features & Engineering Highlights:\n\n• Advanced DBMS Architecture: Pushed the boundaries of PostgreSQL with automated financial aggregators (`trg_calculate_bill` and `fn_generate_bill`) calculating room rentals, diagnostics, and consultation charges instantly upon patient discharge. Transaction-level atomic triggers (`trg_prevent_double_booking`) eliminate overlapping appointments, and table triggers update bed occupancy stats in real-time.\n\n• Multi-Actor Clinical Workflow: Coordinated role-specific portals for Admins (revenue analytics, bed control, staff rosters), Doctors & Nurses (triage intake, vitals entry, precise ICD-based diagnostic records, and digital prescriptions), and Patients (secure passcode login, clinical summary downloads, printable CSS-isolated bills, and staff feedback forms).\n\n• UI/UX and Analytics Engine: Designed a high-fidelity glassmorphic clinical command center using React 19, Zustand, and custom CSS. Employs responsive data visualizers powered by Recharts to display interactive patient intake trends and daily financial updates.\n\n• Domain-Driven Security: Enforces secure authentication and authorization via JSON Web Tokens (JWT) with strict Role-Based Access Control (RBAC) across all protected REST API routes.",
            technologies: ["React", "Node.js", "PostgreSQL", "Tailwind", "JavaScript"],
            image: hmsImg1,
            images: [hmsImg1, hmsImg2, hmsImg3, hmsImg4, hmsImg5, hmsImg6, hmsImg7, hmsImg8, hmsImg9],
            status: "completed",
            links: {
                github: "https://github.com/kiran-8287/hospital-management-system"
            }
        },
        {
            id: "lumina-crm",
            name: "Lumina CRM",
            category: "Full-Stack Application",
            description: "Lumina CRM is a full-stack client lead management system built to simulate real-world SaaS CRM workflows. It supports end-to-end lead lifecycle tracking, secure JWT-based authentication, and role-protected routes.",
            fullDescription: "Lumina CRM is a full-stack client lead management system built to simulate real-world SaaS CRM workflows. It supports end-to-end lead lifecycle tracking, secure JWT-based authentication, and role-protected routes. The application features lead analytics, activity timelines, and advanced filtering for efficient lead management. The frontend is developed using React and TypeScript, while the backend uses Node.js and Express. PostgreSQL (Supabase) is used for relational data storage with well-structured schemas. The project emphasizes scalable architecture, clean API design, and practical application of database concepts learned through coursework.",
            technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind"],
            image: luminaImg1,
            images: [luminaImg1, luminaImg2, luminaImg3, luminaImg4, luminaImg5],
            status: "completed",
            links: {
                github: "https://github.com/kiran-8287/FUTURE_FS_02",
                video: "https://www.linkedin.com/posts/saikiran-vullengala_postgresql-fullstack-reactjs-activity-7425804491293184001-CA76?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAFNaoGoB-qDVGkOpGqQho3uU5D12E3AfXHY&utm_campaign=copy_link"
            }
        },
        {
            id: "rubiks",
            name: "Rubiks Cube Solver",
            category: "Web Application",
            description: "Developed an interactive Rubik's Cube solver using React and Vite that validates user-input cube states and generates optimal solving sequences with the cubejs solver running in a Web Worker. Features include step-by-step solutions, keyboard shortcuts, and theme persistence.",
            fullDescription: "An interactive web-based Rubik's Cube solver that brings the classic puzzle to the digital realm. Built with React and Vite, this application allows users to input their cube's current state and receive optimal solving sequences powered by the cubejs algorithm running in a Web Worker for non-blocking performance. The interface features intuitive keyboard shortcuts for quick cube manipulation, step-by-step solution visualization, and persistent theme preferences. The solver validates cube states to ensure solvability and provides detailed move-by-move instructions to help users understand the solving process.",
            technologies: ["JavaScript", "React", "Vite", "cubejs"],
            image: rubiksImg1,
            images: [rubiksImg1, rubiksImg2, rubiksImg3, rubiksImg4],
            status: "completed",
            links: {
                github: "https://github.com/kiran-8287/rubiks-cube-solver",
                demo: "https://rubiks-cube-solver-puce.vercel.app"
            }
        }
    ]
};
