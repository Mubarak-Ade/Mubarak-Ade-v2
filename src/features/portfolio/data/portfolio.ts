export const ROLES = [
  "Full-Stack Developer",
  "Backend Engineer",
  "MERN Specialist",
  "TypeScript Enthusiast",
];

export type StackColor = "teal" | "amber" | "indigo";
export type ProjectCategory = "Fullstack" | "Frontend" | "Backend";

export interface ProjectDetailContent {
  role: string;
  timeline: string;
  overview: string;
  problemPoints: string[];
  challenges: Array<{
    label: string;
    title: string;
    desc: string;
  }>;
  features: Array<{
    title: string;
    desc: string;
  }>;
  codeTitle: string;
  codeSnippet: string;
}

export interface PortfolioProject extends ProjectDetailContent {
  num: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  desc: string;
  stack: Array<{ label: string; color: StackColor }>;
  github: string | null;
  demo: string | null;
}

interface ProjectInput {
  num: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  desc: string;
  stack: string[];
  github?: string;
  demo?: string;
  detail?: Partial<ProjectDetailContent>;
}

const backendTools = new Set([
  "Node.js",
  "Express.js",
  "MongoDB",
  "Nodemailer",
  "Weather API",
]);

const stackColorFor = (label: string): StackColor => {
  if (["React", "TypeScript"].includes(label)) return "teal";
  if (backendTools.has(label)) return "amber";
  return "indigo";
};

const commonProblems = [
  "Turn complex product requirements into a fast, understandable user flow.",
  "Keep frontend state, API errors, and server validation predictable across screens.",
];

const commonChallenges = [
  {
    label: "Challenge 01",
    title: "Clean Data Flow",
    desc: "Designed a predictable request and state layer so UI updates stay responsive without hiding backend failures.",
  },
  {
    label: "Challenge 02",
    title: "Production-Ready UX",
    desc: "Focused on responsive layouts, loading states, and clear feedback loops across the core workflow.",
  },
];

const commonFeatures = [
  {
    title: "Responsive Interface",
    desc: "Built layouts that stay usable across desktop and mobile screens.",
  },
  {
    title: "Typed Frontend",
    desc: "Used TypeScript and structured component patterns to reduce runtime mistakes.",
  },
  {
    title: "API Integration",
    desc: "Connected client workflows to backend resources with careful error handling.",
  },
  {
    title: "Data Integrity",
    desc: "Validation and defensive UI states keep invalid actions from leaking into the system.",
  },
];

const commonCodeSnippet = `const createResource = async (payload) => {
  const parsed = schema.safeParse(payload);

  if (!parsed.success) {
    throw new ValidationError(parsed.error);
  }

  const result = await service.create(parsed.data);
  return normalizeResponse(result);
};`;

const defaultRoleFor = (category: ProjectCategory) =>
  category === "Frontend" ? "Frontend Engineer" : "Full-stack Engineer";

const defineProject = ({
  stack,
  github,
  demo,
  detail,
  ...project
}: ProjectInput): PortfolioProject => ({
  ...project,
  stack: stack.map((label) => ({ label, color: stackColorFor(label) })),
  github: github || null,
  demo: demo || null,
  role: defaultRoleFor(project.category),
  timeline: "2024",
  overview: project.desc,
  problemPoints: commonProblems,
  challenges: commonChallenges,
  features: commonFeatures,
  codeTitle: "Implementation Flow",
  codeSnippet: commonCodeSnippet,
  ...detail,
});

export const PROJECTS: PortfolioProject[] = [
  defineProject({
    num: "01",
    slug: "memo-dev",
    name: "Memo Dev",
    category: "Fullstack",
    desc: "MemoDev is a full-stack developer knowledge vault for saving code snippets, technical notes, and reusable implementation ideas in one place.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind",
      "Node.js",
      "MongoDB",
      "Nodemailer",
      "Express.js",
      "Zustand",
      "TanStack Query",
      "Zod",
    ],
    github: "https://github.com/Mubarak-Ade/MemoDev",
    demo: "https://memodev.vercel.app/snippets/",
    detail: {
      timeline: "2025",
      overview:
        "MemoDev gives developers one focused place to store reusable snippets, technical notes, implementation ideas, and project-specific references. The architecture centers around fast retrieval, flexible tagging, and a dashboard built for repeated daily use.",
      problemPoints: [
        "Developers often solve the same implementation problem more than once because useful code lives across old repos, chats, and notes.",
        "Snippet libraries become noisy quickly unless tags, projects, languages, and search are modeled clearly from the start.",
      ],
      challenges: [
        {
          label: "Challenge 01",
          title: "Knowledge Retrieval",
          desc: "Structured snippets by project, tag, and language so saved ideas stay searchable instead of becoming another dump of notes.",
        },
        {
          label: "Challenge 02",
          title: "Focused Dashboard UX",
          desc: "Designed the dashboard around quick capture and fast revisit flows, reducing friction for daily developer use.",
        },
      ],
      features: [
        {
          title: "Snippet Vault",
          desc: "Save code, implementation notes, and reusable ideas with language and project context.",
        },
        {
          title: "Tagged Organization",
          desc: "Tag-based browsing keeps references discoverable as the library grows.",
        },
        {
          title: "Auth + Email Flow",
          desc: "Secure account flows and Nodemailer-backed communication support production usage.",
        },
        {
          title: "Server State",
          desc: "TanStack Query keeps reads, mutations, loading, and cache refreshes predictable.",
        },
      ],
      codeTitle: "Snippet Creation Flow",
      codeSnippet: `const createSnippet = async (payload) => {
  const parsed = snippetSchema.safeParse(payload);

  if (!parsed.success) {
    throw new ApiError("Invalid snippet payload", 400);
  }

  return Snippet.create({
    ...parsed.data,
    owner: auth.userId,
  });
};`,
    },
  }),
  defineProject({
    num: "02",
    slug: "shina-store",
    name: "Shina Store",
    category: "Fullstack",
    desc: "A full-stack laptop e-commerce platform with a customer storefront, authentication, cart and checkout flow, and an admin dashboard for product and order management.",
    stack: ["React", "TypeScript", "Tailwind", "Node.js", "MongoDB", "Express.js", "Zustand", "TanStack Query", "Zod"],
    github: "https://github.com/Mubarak-Ade/Fullstack-Laptop-E-commerce-website",
    demo: "https://shina-store.vercel.app/",
    detail: {
      timeline: "2025",
      overview:
        "Shina Store is a complete laptop e-commerce platform with customer shopping flows, secure authentication, admin product management, order handling, and media uploads.",
      problemPoints: [
        "E-commerce flows need consistent cart, checkout, order, and inventory behavior across user and admin surfaces.",
        "Admin dashboards must be powerful without exposing sensitive actions to unauthorized users.",
      ],
      challenges: [
        {
          label: "Challenge 01",
          title: "Role-Based Control",
          desc: "Separated customer and admin capabilities with protected APIs and guarded dashboard routes.",
        },
        {
          label: "Challenge 02",
          title: "Product Media Workflow",
          desc: "Integrated Cloudinary so product images can be uploaded, stored, and presented cleanly.",
        },
      ],
      features: [
        { title: "Customer Storefront", desc: "Browse laptop products through a responsive storefront experience." },
        { title: "Cart + Checkout", desc: "Persistent shopping flow from cart management through order creation." },
        { title: "Admin Dashboard", desc: "Manage products and orders through protected admin views." },
        { title: "Cloudinary Uploads", desc: "Reliable image handling for product media." },
      ],
      codeTitle: "Protected Admin Route",
    },
  }),
  defineProject({
    num: "03",
    slug: "treevia",
    name: "Treevia",
    category: "Fullstack",
    desc: "A MERN quiz web application supporting guest users, authenticated users, quiz attempts, result tracking, and admin quiz management.",
    stack: ["React", "TypeScript", "Tailwind", "Node.js", "MongoDB", "Express.js", "Zustand"],
    github: "https://github.com/Mubarak-Ade/treevia---full-stack-quiz-website",
    demo: "https://treevia-web.vercel.app",
    detail: {
      timeline: "2025",
      overview:
        "Treevia is a MERN quiz platform that supports guest attempts, authenticated progress, result tracking, and admin-managed quiz content.",
      problemPoints: [
        "Quiz products need reliable attempt tracking so users can trust scores, progress, and result pages.",
        "Admin quiz management needs to stay separate from public attempt flows while sharing the same domain model.",
      ],
      challenges: [
        {
          label: "Challenge 01",
          title: "Attempt Lifecycle",
          desc: "Modeled quiz attempts from start through result calculation so guest and authenticated sessions stay consistent.",
        },
        {
          label: "Challenge 02",
          title: "Content Management",
          desc: "Built admin management flows for quiz content without coupling them to the public quiz interface.",
        },
      ],
      features: [
        { title: "Guest Attempts", desc: "Users can take quizzes without needing an account first." },
        { title: "Result Tracking", desc: "Scores and outcomes are presented in a clear result experience." },
        { title: "Admin Quiz Tools", desc: "Admin-facing workflows support quiz creation and management." },
        { title: "MERN Architecture", desc: "React and Express communicate through clean REST API boundaries." },
      ],
      codeTitle: "Quiz Attempt Submit",
      codeSnippet: `const submitAttempt = async ({ attemptId, answers }) => {
  const attempt = await Attempt.findById(attemptId);
  assertAttemptIsOpen(attempt);

  attempt.answers = answers;
  attempt.score = calculateScore(attempt.questions, answers);
  attempt.completedAt = new Date();

  return attempt.save();
};`,
    },
  }),
  defineProject({
    num: "04",
    slug: "fullstack-blog-website",
    name: "Fullstack Blog Website",
    category: "Fullstack",
    desc: "A full-featured blog platform with authentication, a rich post editor, comments, and an admin dashboard.",
    stack: ["React", "TypeScript", "Shadcn", "Node.js", "MongoDB", "Express.js", "Zustand"],
    github: "https://github.com/Mubarak-Ade/Blog-Website",
    demo: "https://aim-blog.vercel.app",
    detail: {
      timeline: "2025",
      overview:
        "A complete publishing platform with authentication, post creation, comments, and admin controls built on a React and Node/MongoDB stack.",
      codeTitle: "Post Validation",
    },
  }),
  defineProject({
    num: "05",
    slug: "tailor-design-landing-page",
    name: "Tailor Design Landing Page",
    category: "Frontend",
    desc: "A sleek landing page for a fashion brand, designed to highlight products with elegance, responsiveness, and smooth motion.",
    stack: ["React", "Tailwind", "Framer Motion"],
    github: "https://github.com/Mubarak-Ade/Tailoring-Landing-page",
    demo: "https://anike-fashion.vercel.app/",
    detail: {
      overview: "A polished fashion landing page focused on responsive composition, motion, and product presentation.",
      codeTitle: "Animated Section",
    },
  }),
  defineProject({
    num: "06",
    slug: "laptop-sales-e-commerce-website",
    name: "Laptop Sales E-Commerce Website",
    category: "Frontend",
    desc: "A clean, minimalist e-commerce web interface for laptop sales with product listings, cart functionality, and responsive layouts.",
    stack: ["React", "Tailwind", "Framer Motion", "Context API"],
    github: "https://github.com/Mubarak-Ade/Laptop-E-commerce-website",
    demo: "https://laptop-e-commerce-website.vercel.app/",
    detail: {
      overview: "A frontend e-commerce interface with product browsing, cart interactions, and responsive layouts.",
      codeTitle: "Cart Update Flow",
    },
  }),
  defineProject({
    num: "07",
    slug: "portfolio",
    name: "Portfolio",
    category: "Frontend",
    desc: "A personal developer portfolio showcasing skills, experience, and projects with attention to accessibility and visual storytelling.",
    stack: ["React", "Tailwind", "Framer Motion"],
    github: "https://github.com/Mubarak-Ade/Mubaraq-Ade",
    demo: "https://mubaraq-adeshina.vercel.app/",
    detail: {
      overview: "A personal portfolio designed to communicate skills, projects, and working style with a focused visual system.",
      codeTitle: "Section Composition",
    },
  }),
  defineProject({
    num: "08",
    slug: "simple-frontend-quiz-app",
    name: "Simple Frontend Quiz App",
    category: "Frontend",
    desc: "A lightweight quiz interface made with React and Framer Motion, featuring animated transitions and responsive design.",
    stack: ["React", "Tailwind", "Framer Motion"],
    detail: {
      overview: "A lightweight quiz UI focused on animated question transitions and responsive interaction patterns.",
      codeTitle: "Answer State",
    },
  }),
  defineProject({
    num: "09",
    slug: "simple-weather-api-website",
    name: "Simple Weather API Website",
    category: "Frontend",
    desc: "A weather app that fetches real-time weather data from an external API and presents temperature and location data in a clean UI.",
    stack: ["React", "Tailwind", "Weather API"],
    github: "https://github.com/Mubarak-Ade/Mubaraq-Ade",
    demo: "https://weather-sphere-iota.vercel.app/",
    detail: {
      overview: "A weather interface that fetches external API data and presents location conditions through a clean responsive UI.",
      codeTitle: "Weather Fetch",
    },
  }),
  defineProject({
    num: "10",
    slug: "full-stack-task-manager",
    name: "Full Stack Task Manager",
    category: "Backend",
    desc: "A MERN task management web app that allows users to create, update, and track tasks efficiently.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Material UI", "Node.js", "Express.js", "MongoDB", "Context API"],
    github: "https://github.com/Mubarak-Ade/Task-Manager",
    detail: {
      role: "Full-stack Engineer",
      overview: "A MERN task management app with CRUD workflows for creating, updating, and tracking tasks.",
      codeTitle: "Task Mutation",
    },
  }),
  defineProject({
    num: "11",
    slug: "basic-todo-website",
    name: "Basic Todo Website",
    category: "Frontend",
    desc: "A minimal task organizer built with React and Tailwind CSS for adding and managing daily tasks.",
    stack: ["React", "Tailwind CSS"],
    detail: {
      overview: "A minimal React task organizer for adding and managing daily tasks with a simple interface.",
      codeTitle: "Todo State",
    },
  }),
];

export const SKILLS = [
  {
    group: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "React Hook Form", "Zod", "Axios", "Context API"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "MongoDB", "Mongoose", "Redis", "JWT", "REST APIs"],
  },
  {
    group: "Architecture",
    items: ["RBAC", "Cache-aside", "Token rotation", "Idempotency", "Aggregation pipelines", "Service layer pattern"],
  },
  {
    group: "DevOps & Tools",
    items: ["Vercel", "Render", "Git", "Cloudinary", "Resend", "Linux", "Postman"],
  },
];

export const CONTACT_METHODS = [
  { label: "Location", value: "Kano, Nigeria", accent: false },
  { label: "Education", value: "BSc Software Engineering, BUK", accent: false },
  { label: "Core Stack", value: "MERN + TypeScript", accent: true },
  { label: "Role target", value: "Full-stack / Backend", accent: false },
  { label: "Work style", value: "Remote-first", accent: false },
];
