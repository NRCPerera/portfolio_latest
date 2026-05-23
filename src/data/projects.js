export const projects = [
  {
    id: 1,
    name: "Green Build",
    year: "2025–2026",
    description:
      "Cloud-native ML platform predicting construction delays, cost overruns, and sustainability metrics across 4 integrated ML models.",
    stack: [
      "Python",
      "FastAPI",
      "XGBoost",
      "TensorFlow",
      "Node.js",
      "React",
      "MongoDB",
      "Docker",
    ],
    bullets: [
      "Architected microservices platform integrating 4 ML models (delay forecasting, cost overrun prediction, sustainability analysis, quantity takeoff) with Node.js/Express REST API",
      "Built FastAPI services using XGBoost, TensorFlow, and computer vision for explainable ML predictions on construction risk assessment",
      "Designed MongoDB schemas for project metadata, prediction results, and audit trails with optimised queries for real-time multi-user collaboration",
      "Developed React frontend with real-time data visualisation, async ML pipelines, Docker deployment, and cloud infrastructure",
    ],
  },
  {
    id: 2,
    name: "Get-Fit",
    year: "2025–2026",
    description:
      "Comprehensive gym management platform with React admin dashboard, React Native mobile app, and Node.js backend released on Play Store and App Store.",
    stack: [
      "JavaScript",
      "React",
      "React Native",
      "Node.js",
      "MongoDB",
      "Stripe",
      "Firebase",
      "Docker",
    ],
    bullets: [
      "Architected and deployed a full-stack gym management platform with Node.js/Express REST API backend, React admin web dashboard, and React Native mobile app successfully released on both Play Store and App Store",
      "Implemented multi-role authentication system with JWT-based security and role-based access control (RBAC) supporting members, instructors, and administrators with specialized interface workflows",
      "Designed MongoDB schemas for user profiles, exercise library, training schedules, nutrition plans, and payment records; optimized queries for real-time multi-user collaboration and instructor-member interactions",
      "Developed React Native mobile application with Expo, featuring offline-first architecture, Redux state management, real-time Firebase Cloud Messaging notifications, and seamless payment integration with Stripe payment processing",
      "Built responsive React + Vite admin dashboard enabling gyms to manage users, exercises, schedules, nutrition plans, medical forms, and instructor ratings with comprehensive CRUD operations",
      "Integrated third-party services including Stripe for payment processing, Firebase for push notifications and authentication, and Cloudinary for media management, deployed across containerized infrastructure",
      "Led complete end-to-end development from API design and database architecture to mobile/web UI implementation and production deployment, enabling efficient gym operations and enhanced member engagement",
    ],
  },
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
      "InLegalBERT",
    ],
    bullets: [
      "Architected Express.js API Gateway routing requests to 7 independent backend services for mock trials, judgment prediction, and document drafting",
      "Developed JWT-based auth with RBAC, bcrypt hashing, and account lockout in Node.js with MongoDB schema design for user profiles and security state",
      "Built Python NLP services using InLegalBERT and transformers to validate legal arguments and predict case outcomes from Sri Lankan court documents",
      "Implemented real-time multi-user collaboration in React with WebSocket connections, Tailwind CSS, and Axios JWT interceptors for live mock trial sessions",
    ],
  },
  {
    id: 4,
    name: "AcademicSched",
    year: "2025",
    description:
      "Intelligent presentation scheduling system automating conflict detection, examiner assignment, and Google Meet provisioning.",
    stack: ["MERN Stack", "Flask", "Google Meet API", "MySQL", "REST APIs"],
    bullets: [
      "Architected full-stack platform with React, Node.js/Express, and Flask microservice for scheduling logic following clean MVC separation",
      "Engineered automated conflict detection across hundreds of concurrent sessions spanning student, examiner, and room constraints",
      "Automated Google Meet link generation and real-time email/SMS notifications triggered by scheduling pipeline events",
      "Built CI/CD pipelines and managed version control with GitHub branching strategies",
    ],
  },
  {
    id: 5,
    name: "Highly Available Web App on AWS",
    year: "2025",
    description:
      "Production-grade multi-tier AWS infrastructure with Auto Scaling, RDS Multi-AZ, and layered VPC security.",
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
