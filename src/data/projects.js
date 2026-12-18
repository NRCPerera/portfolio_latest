import membership from '../assets/projects/membership.webp'
import dashboard from '../assets/projects/dashboard.webp'
import instructor from '../assets/projects/instructor.webp'
import plan from '../assets/projects/plan.webp'
import walls from '../assets/projects/walls.webp'
import openings from '../assets/projects/openings.webp'
import agent from '../assets/projects/agent.webp'

export const featured = [
  {
    id: 2,
    slug: 'getfit',
    name: 'GetFit',
    year: '2025–2026',
    category: 'Full-stack mobile application',
    status: 'Published on iOS and Android',
    description: 'Gym members can choose a plan, pay for it, and follow their training schedules. Staff manage memberships and programs from a web dashboard.',
    stack: ['React Native', 'Expo', 'Node.js', 'MongoDB', 'Express.js', 'Mongoose', 'Redux Toolkit', 'Stripe', 'Expo Notifications', 'React', 'Vite'],
    problem: 'Members, instructors, and administrators need access to the same gym records, but each role has different permissions and daily tasks.',
    solution: 'The mobile app brings Silver, Gold, and Platinum memberships, payments, instructor profiles, and training plans together. Staff can manage exercises, schedules, and nutrition plans from the dashboard.',
    architecture: 'The Expo app and React administration dashboard share a Node.js and Express API. Mongoose models store membership, schedule, and payment records in MongoDB. Stripe handles payments and the backend sends push notifications through Expo.',
    contribution: 'I designed the API and database schemas, built mobile screens and the React dashboard, and integrated payments and push notifications.',
    challenge: 'A member checking a payment should never have the same permissions as an administrator issuing a refund. The backend verifies tokens and applies role checks to restricted routes.',
    result: 'The app shipped on the Apple App Store and Google Play. The mobile experience spans 25+ screens, supported by 30+ API endpoints.',
    images: [[membership, 'Membership plans'], [dashboard, 'Member dashboard'], [instructor, 'Instructor directory']],
    github: 'https://github.com/NRCPerera/Get-Fit-app',
    links: [
      ['Backend on GitHub', 'https://github.com/NRCPerera/Get-Fit-backend'],
      ['Apple App Store', 'https://apps.apple.com/lk/app/get-fit/id6756215521?uo=4'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.getfit.app'],
    ],
  },
  {
    id: 1,
    slug: 'green-build',
    name: 'Green Build',
    year: '2025–2026',
    category: 'AI · Machine learning · Computer vision',
    status: 'Group research',
    description: 'A computer vision pipeline measures walls, identifies openings, and estimates construction quantities from 2D floor plans.',
    stack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'U-Net++', 'Mask R-CNN', 'Docker', 'React', 'Node.js'],
    problem: 'Estimators have to trace walls and deduct door and window openings before they can calculate net wall area. A change to the plan can mean repeating those measurements.',
    solution: 'The takeoff workflow segments walls and rooms, locates openings, and converts pixel measurements into quantities using the drawing scale and wall height.',
    architecture: 'The team platform combines React and Node.js with containerized Python services. The research pipeline uses U-Net++ with ResNet-34 for walls, Mask R-CNN for doors and windows, and U-Net++ with EfficientNet-B3 for rooms.',
    contribution: 'I worked on automated quantity takeoff, connecting floor plan analysis to wall measurements and deductions for openings. The wider team project also covered construction delays, cost overruns, and sustainability.',
    challenge: 'Resizing a drawing changes how many pixels represent a metre. The takeoff service adjusts the scale before measuring wall centrelines and subtracting openings.',
    result: 'The pipeline returns wall length, gross and net wall areas, opening counts, and room estimates. The research uses Dice and IoU for segmentation overlap and MAPE for quantity error.',
    images: [[plan, 'Input floor plan'], [walls, 'Predicted wall mask'], [openings, 'Detected doors (green) and windows (red)']],
    sample: {
      note: 'Local research run on CubiCasa5K sample 1000 using the ResNet-34 wall checkpoint. The example assumes 25 pixels per metre and 3 m walls. These are model estimates, not surveyed measurements or accuracy scores.',
      quantities: [['Wall length', '106.33 m'], ['Gross wall area', '319.00 m²'], ['Openings', '7.87 m²'], ['Net wall area', '311.13 m²'], ['Doors / windows', '16 / 17']],
    },
    github: 'https://github.com/NRCPerera/Green-Build',
  },
  {
    id: 8,
    slug: 'technical-document-agent',
    name: 'Technical Document Agent',
    year: '2026',
    status: 'In development',
    category: 'AI · Automation · Software engineering',
    description: 'SpecCraft turns scattered source documents into a software requirements specification (SRS) that a reviewer can question, revise, and export.',
    stack: ['React', 'Spring Boot', 'FastAPI', 'Claude', 'TypeScript', 'Vite', 'Java 21', 'PostgreSQL', 'Python', 'Google Drive'],
    problem: 'Requirements often live in several documents. A writer has to reconcile conflicting statements and track which decisions still need an answer.',
    solution: 'The reviewer selects files from Google Drive, runs analysis, and answers clarification questions. They can then draft sections, inspect flags, and request revisions before exporting a specification.',
    architecture: 'A React workspace follows background jobs through a Spring Boot API backed by PostgreSQL. A Python FastAPI service extracts source text and calls Claude for fact extraction, gap analysis, and section drafting.',
    contribution: 'I implemented the staged workspace and review flags, added caching for extracted facts, and worked on conflict resolution, redrafting, and Markdown export.',
    challenge: 'A polished draft can hide unresolved decisions. The workflow surfaces open questions and quality checks so reviewers can trace issues back to their sources and revise affected sections.',
    result: 'The codebase includes staged analysis, drafting, quality review, and Markdown export. Development is ongoing. The separate one-step generation endpoint is still a stub.',
    images: [[agent, 'SpecCraft sign-in screen from the local frontend build']],
  },
]

export const archive = [
  {
    id: 3,
    name: "AI-Powered Legal Education Platform",
    year: "2025",
    description:
      "Microservices learning platform with AI mock trials, judgment prediction, and legal document drafting.",
    stack: [
      "Node.js",
      "Python",
      "React",
      "MongoDB",
      "JWT",
      "WebSocket",
      "Legal-BERT",
    ],
    bullets: [
      "Architected Express.js API Gateway routing requests to backend services for mock trials, judgment prediction, and document drafting",
      "Developed JWT-based auth with RBAC, bcrypt hashing, and account lockout in Node.js with MongoDB schema design for user profiles and security state",
      "Worked on Python NLP services for mock trials and judgment prediction using legal language models",
      "Implemented real-time multi-user collaboration in React with WebSocket connections, Tailwind CSS, and Axios JWT interceptors for live mock trial sessions",
    ],
  },
  {
    id: 4,
    name: "AcademicSched",
    year: "2025",
    description:
      "Presentation scheduling system for matching examiners to sessions, checking conflicts, and sending schedule updates.",
    stack: ["React", "Node.js", "MongoDB", "Flask", "REST APIs"],
    bullets: [
      "Architected full-stack platform with React, Node.js/Express, and Flask microservice for scheduling logic following clean MVC separation",
      "Engineered automated conflict detection for presentation sessions with student, examiner, and room constraints",
      "Implemented schedule notifications with email delivery through SMTP",
      "Built CI/CD pipelines and managed version control with GitHub branching strategies",
    ],
  },
  {
    id: 5,
    name: "Highly Available Web App on AWS",
    year: "2025",
    description:
      "Multi-tier AWS infrastructure project with Auto Scaling, RDS Multi-AZ, and layered VPC security.",
    stack: [
      "EC2",
      "Auto Scaling",
      "ALB",
      "RDS",
      "S3",
      "VPC",
      "IAM",
      "CloudWatch",
    ],
    bullets: [
      "Designed multi-tier AWS architecture with EC2, ALB, Auto Scaling Groups, and Multi-AZ RDS",
      "Built layered VPC with public/private/database subnets, Security Groups, NACLs, route tables, and NAT gateways following AWS security best practices",
      "Configured IAM roles and least-privilege policies across EC2 profiles, S3 buckets, and RDS access controls",
      "Monitored via CloudWatch; automated deployment with Bash scripting and AWS CLI",
    ],
  },
  {
    id: 6,
    name: "Skill Sharing and Learning Platform",
    github: "https://github.com/NRCPerera/skill-sharing-platform1",
    year: "2024",
    description:
      "Full-stack social learning platform with OAuth 2.0 auth, content APIs, and automated CI/CD.",
    stack: [
      "Spring Boot",
      "React",
      "MySQL",
      "OAuth 2.0",
      "GitHub Actions",
    ],
    bullets: [
      "Built full-stack platform with Spring Boot backend and React frontend with secure OAuth 2.0 authentication and session management",
      "Designed normalised MySQL schemas for users, content, and interactions with indexed queries for performance",
      "Configured GitHub Actions CI/CD pipelines for reliable deployments across development and production environments",
    ],
  },
  {
    id: 7,
    name: "Floor Plan Reconstruction",
    year: "2024–2025",
    description:
      "Deep learning pipeline for automated 2D-to-3D floor plan reconstruction using computer vision.",
    stack: ["Python", "PyTorch", "TensorFlow", "OpenCV", "CUDA"],
    bullets: [
      "Built automated data ingestion and preprocessing pipelines for large image datasets with augmentation and normalisation",
      "Developed and evaluated deep learning models for 2D segmentation and 3D reconstruction, tuning hyperparameters to optimise performance",
      "Implemented CUDA-optimised training pipelines to accelerate iteration and experimentation",
      "Produced evaluation reports with accuracy metrics, loss curves, and confusion matrices",
    ],
  },
];



export const projects = [...featured, ...archive]
