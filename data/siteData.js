export const siteData = {
  name: "Sujal Valsur",
  role: "Full-Stack Developer",
  location: "India",
  availability: "Open to internships",
  email: "sujalvalsur11@gmail.com",
  linkedin: "https://www.linkedin.com/in/sujal-valsur",
  github: "https://github.com/sujal2694",
  leetcode: "",
  resume: "/My Resume.pdf",
  bio: "Full-Stack Developer building reliable, production-style web applications with modern APIs, databases and responsive interfaces.",
  about: "I'm a Computer Science and Engineering student who enjoys building web applications from the interface to the database. I work mainly with React, Next.js, Node.js, Express and MongoDB. As a Full Stack Developer Intern at Unified Mentor, I built an e-commerce website for buying and renting furniture, handling both the frontend and backend. My projects include AVENOR, an online fashion store; RentEase, a furniture and appliance rental platform; and Tomato, a food delivery platform. Through them, I've worked on secure authentication, REST APIs, admin dashboards and Stripe payments. I'm looking for opportunities where I can contribute to real products, learn from experienced developers and keep improving. If you're hiring interns or working on something interesting, I'd be happy to connect.",
  philosophy: "Building reliable products, end to end.",
  strengths: [
    ["Clean backend architecture", "Secure APIs, databases and authentication"],
    ["Responsive web experiences", "Modern React and Next.js interfaces"],
    ["Production-ready deployments", "Git, Vercel and full-stack workflows"],
  ],
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Process", href: "#process" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    number: "01",
    title: "Tomato",
    category: "Food Delivery Platform",
    description:
      "A full-stack food ordering platform with restaurant browsing, secure authentication, cart management and Stripe-powered checkout.",
    bullets: [
      "Built responsive customer and admin experiences with React.",
      "Implemented REST APIs, authentication and MongoDB data models.",
      "Integrated payments and order status workflows.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    github: "https://github.com/sujal2694",
    live: "https://food-del-full-stack-psi.vercel.app/",
  },
  {
    number: "02",
    title: "AVENOR",
    category: "Fashion E-commerce",
    description:
      "A full-stack fashion store with product discovery, account management, cart workflows and an operational admin dashboard.",
    bullets: [
      "Designed a responsive product and catalog experience.",
      "Built secure authentication and protected routes.",
      "Implemented inventory, order and payment integrations.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    github: "https://github.com/sujal2694",
    live: "https://forever-orpin-omega.vercel.app/",
  },
  {
    number: "03",
    title: "RentEase",
    category: "Furniture & Appliance Rental",
    description:
      "A rental marketplace for browsing furniture and appliances, managing availability and completing rental bookings.",
    bullets: [
      "Created a responsive catalog and booking interface.",
      "Implemented RESTful marketplace and rental APIs.",
      "Designed MongoDB schemas for inventory and orders.",
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "REST APIs"],
    github: "https://github.com/sujal2694",
    live: "https://furniture-shop-gules.vercel.app/",
  },
];

export const skills = [
  { name: "Python", category: "Languages", description: "General-purpose scripting, APIs and machine-learning workflows.", icon: "python" },
  { name: "JavaScript", category: "Languages", description: "Interactive, scalable experiences across the web.", icon: "javascript" },
  { name: "TypeScript", category: "Languages", description: "Type-safe application development at production scale.", icon: "typescript" },
  { name: "SQL", category: "Languages", description: "Querying and modeling relational application data.", icon: "sql" },
  { name: "React", category: "Frontend", description: "Component-driven interfaces for responsive web applications.", icon: "react" },
  { name: "Vite", category: "Frontend", description: "Fast, modern frontend tooling and development workflows.", icon: "vite" },
  { name: "Tailwind CSS", category: "Frontend", description: "Utility-first, responsive interface implementation.", icon: "tailwind" },
  { name: "Node.js", category: "Backend", description: "Scalable server-side JavaScript services and APIs.", icon: "node" },
  { name: "Express", category: "Backend", description: "RESTful web services and middleware architecture.", icon: "express" },
  { name: "REST APIs", category: "Backend", description: "Structured HTTP interfaces for connected applications.", icon: "api" },
  { name: "Socket.io", category: "Backend", description: "Real-time event communication between clients and servers.", icon: "socket" },
  { name: "Prisma", category: "Backend", description: "Typed database access and application data modeling.", icon: "prisma" },
  { name: "PostgreSQL", category: "Databases", description: "Reliable relational storage for production applications.", icon: "postgresql" },
  { name: "MongoDB", category: "Databases", description: "Flexible document data for full-stack applications.", icon: "mongodb" },
  { name: "Firebase", category: "Databases", description: "Realtime data, authentication and hosted app services.", icon: "firebase" },
  { name: "OpenCV", category: "AI / ML", description: "Computer vision and image-processing pipelines.", icon: "opencv" },
  { name: "API Integration", category: "AI / ML", description: "Connecting external models and services to applications.", icon: "api" },
  { name: "Functional", category: "Testing", description: "Validating complete features and user workflows.", icon: "test" },
  { name: "Integration", category: "Testing", description: "Verifying reliable communication between system components.", icon: "integration" },
  { name: "Debugging", category: "Testing", description: "Tracing failures and resolving application defects.", icon: "debug" },
  { name: "Postman", category: "Testing", description: "API testing, debugging and automated request collections.", icon: "postman" },
  { name: "Git", category: "Tools", description: "Version control and collaborative source workflows.", icon: "git" },
  { name: "GitHub", category: "Tools", description: "Repositories, pull requests and developer collaboration.", icon: "github" },
  { name: "Jupyter", category: "Tools", description: "Interactive notebooks for experiments and analysis.", icon: "jupyter" },
  { name: "VS Code", category: "Tools", description: "Primary code editor and development workspace.", icon: "vscode" },
];

export const processSteps = [
  {
    number: "01",
    title: "Understand",
    description: "Clarify requirements, users and the measurable outcome.",
  },
  {
    number: "02",
    title: "Architect",
    description: "Design maintainable interfaces, APIs and data models.",
  },
  {
    number: "03",
    title: "Build",
    description: "Implement focused features with responsive, accessible UI.",
  },
  {
    number: "04",
    title: "Verify",
    description: "Test integrations, edge cases and production workflows.",
  },
];

export const experience = {
  role: "Full Stack Developer Intern",
  company: "Unified Mentor",
  period: "January 2026 - April 2026",
  location: "Gurugram, Haryana",
  points: [
    "Built an e-commerce website for buying and renting furniture with frontend and backend ownership.",
    "Designed responsive interfaces and implemented REST APIs with Node.js, Express and MongoDB.",
    "Worked with authentication, databases and full-stack deployment workflows.",
  ],
};

export const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science and Engineering",
    institution: "",
    period: "",
  },
];

export const certificates = [
  {
    title: "Full Stack Development",
    issuer: "Unified Mentor",
    period: "2026",
    description: "Full-stack development internship and project-based training.",
    file: "/Certificate.pdf",
  },
];
