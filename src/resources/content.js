import { Logo } from "@once-ui-system/core";

const person = {
  firstName: "Hao Yi",
  lastName: "Lee",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Life Engineer",
  avatar: "/images/avatar.jpg",
  email: "lee1hao2yi3@gmail.com",
  location: "Asia/Singapore", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Chinese", "Malay"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>
      I occasionally write about design, technology, and share thoughts on the intersection of
      creativity and engineering.
    </>
  ),
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/lee1hao2yi3",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/haoyilee99",
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Building bridges between design and code</>,
  featured: {
    display: true,
    title: <>Featured project: <strong className="ml-4">Enterprise AI Systems Suite</strong></>,
    href: "/work/enterprise-ai-systems",
  },
  subline: (
    <>
      I'm Hao Yi, a full-stack & AI systems engineer crafting intuitive user experiences
      <br /> and intelligent RAG applications. After hours, I explore AI agents and embedded systems.
    </>
  ),
};

const about = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Hao Yi is a life enthusiast with a passion for transforming complex challenges
        into simple, elegant design solutions. His work spans digital interfaces, interactive
        experiences, and the convergence of design and technology.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "MX",
        timeframe: "2023 - Present",
        role: "System Development and Support",
        achievements: [
          <>
            Redesigned the UI/UX for the FLY platform, resulting in a 20% increase in user
            engagement and 30% faster load times.
          </>,
          <>
            Spearheaded the integration of AI tools into design workflows, enabling designers to
            iterate 50% faster.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/cover-01.jpg",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Creativ3",
        timeframe: "2018 - 2022",
        role: "Lead Designer",
        achievements: [
          <>
            Developed a design system that unified the brand across multiple platforms, improving
            design consistency by 40%.
          </>,
          <>
            Led a cross-functional team to launch a new product line, contributing to a 15% increase
            in overall company revenue.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Universiti Teknologi Malaysia",
        description: <>Studied mechatronics engineering.</>,
      },
      {
        name: "Build the Future",
        description: <>Studied AI and machine learning.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Enterprise AI, Regulatory & ESG Systems",
        description: (
          <>
            Building autonomous Malaysian corporate compliance platforms (CoSec AI, Companies Act
            2016, SSM MBRS 2.0), deterministic Scope 1–3 carbon accounting engines (CarbonLedger MY,
            IFRS S2 / NSRF), and explainable XAI underwriting systems (OptiRisk).
          </>
        ),
        images: [
          {
            src: "/images/projects/enterprise-ai/cover.jpg",
            alt: "Enterprise AI Systems Suite",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/carbonledger-esg/cover.jpg",
            alt: "CarbonLedger MY ESG SaaS",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/cosec-ai/cover.jpg",
            alt: "CoSec AI Consultancy Demo",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Private & Governed Analytics AI",
        description: (
          <>
            Architecting air-gapped local LLM BigQuery schema analysts (Ollama + Gradio 6) and
            multi-layer read-only Text-to-SQL engines with GPU auto-scaling, PII redaction, and
            C-level database authorizers.
          </>
        ),
        images: [
          {
            src: "/images/projects/local-schema-analyst/cover.jpg",
            alt: "Local Schema Analyst",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/telco-analytics/cover.jpg",
            alt: "Telco Conversational Analytics",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Industrial IoT & Real-Time C++20 Systems",
        description: (
          <>
            Developing legacy factory retrofit telemetry stacks (ESP32 C++17, FastAPI/SQLite, Cloud
            Run & Firestore Enterprise) and zero-spin-lock C++20 AMR / CAN bus binary protocol
            engines with CCITT CRC-16 validation.
          </>
        ),
        images: [
          {
            src: "/images/projects/factorypulse-iiot/cover.jpg",
            alt: "FactoryPulse IIoT Legacy Machine Retrofit",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/cpp-telemetry/cover.jpg",
            alt: "Real-Time C++20 Telemetry Engine",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "AI & RAG Engineering",
        description: (
          <>
            Developing domain-specific RAG agents using LangChain, FAISS cosine vector embeddings,
            FastAPI, Google Gemini, and edge Raspberry Pi deployments.
          </>
        ),
        images: [
          {
            src: "/images/projects/law-ai-agent/cover.jpg",
            alt: "Malaysian Law AI Agent",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Full-Stack Web & Cloud Architecture",
        description: (
          <>
            Shipping production apps with Next.js 15, React 19, TypeScript, strict-CSP Python
            stdlib serverless APIs, Docker, Vercel, and Google Cloud Run + Firestore Enterprise.
          </>
        ),
        images: [],
      },
    ],
  },
};

const blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
