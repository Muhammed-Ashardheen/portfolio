export interface PillarItem {
  num: string;
  title: string;
  subtitle: string;
}

export interface CredentialItem {
  badge: string;
  label: string;
}

export interface ProjectItem {
  index: string;
  visualKey: "agriculture" | "lms" | "calculator";
  role: string;
  title: string;
  description: string;
  highlights: string[];
  skills: string[];
}

export interface InternshipItem {
  num: string;
  duration: string;
  title: string;
  organization: string;
  location: string;
  bullets: string[];
}

export interface SkillItem {
  code: string;
  name: string;
  category: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period?: string;
  detail?: string;
}

export interface ContactLinkItem {
  badge: string;
  label: string;
  href?: string;
  external?: boolean;
  isPlaceholder?: boolean;
}

export const PORTFOLIO_DATA = {
  brand: "Ashar.",
  name: "Muhammed Ashardheen",
  role: "Web Developer",
  location: "Chennai, India",
  heroIntro: "Hey, I\u2019m Muhammed Ashardheen",
  heroQuoteTitle: "Responsive web & full-stack development.",
  heroQuoteCopy:
    "Final-year Computer Science student based in Chennai, India, building clean applications with HTML, CSS, JavaScript, React, Node.js, and Python.",
  summaryHeading: "Building Responsive Applications With Clean Code",
  summaryBody:
    "Final-year Computer Science student with a strong foundation in web and full-stack development. Experienced in building responsive web applications using HTML, CSS, JavaScript, React, and Node.js, with basic knowledge of Python. Eager to apply technical skills and grow as a software developer in a professional environment.",

  pillars: [
    { num: "#01", title: "Web Development", subtitle: "HTML, CSS, JavaScript, React" },
    { num: "#02", title: "Full-Stack & Databases", subtitle: "Node.js, MySQL, MongoDB" },
    { num: "#03", title: "Programming", subtitle: "Python, Java, JavaScript, SQL" },
    { num: "#04", title: "Tools & Practices", subtitle: "Git, GitHub, n8n, Agile & Scrum" }
  ] as PillarItem[],

  credentials: [
    { badge: "CB", label: "CodeBind Technologies" },
    { badge: "NM", label: "Naan Mudhalvan AI" },
    { badge: "IBM", label: "NM Grand Hackathon" },
    { badge: "BE", label: "B.E. CS \u00b7 7.95 CGPA" }
  ] as CredentialItem[],

  projects: [
    {
      index: "01",
      visualKey: "agriculture",
      role: "Team Collaborator & Developer",
      title: "AI-Driven Precision Agriculture",
      description:
        "Built an AI-based solution that analyzes agricultural data to support crop monitoring, resource management, and data-driven farming decisions. Collaborated with a team to design and implement the project workflow.",
      highlights: [
        "Analyzes agricultural data for crop monitoring and resource management",
        "Supports data-driven farming decisions through an AI-based workflow",
        "Designed and implemented collaboratively with a project team"
      ],
      skills: ["Python", "HTML", "CSS", "JavaScript"]
    },
    {
      index: "02",
      visualKey: "lms",
      role: "Web Developer",
      title: "Learning Management System (LMS)",
      description:
        "Developed a web-based LMS to manage courses, student information, and learning resources. Implemented user authentication, course management, and content organization with a clean, responsive UI.",
      highlights: [
        "Manages courses, student information, and learning resources in one web app",
        "Includes user authentication and structured course management",
        "Clean, responsive user interface built with HTML, CSS, and JavaScript"
      ],
      skills: ["HTML", "CSS", "JavaScript"]
    },
    {
      index: "03",
      visualKey: "calculator",
      role: "Front-End Developer",
      title: "Simple Calculator Webpage",
      description:
        "Created a responsive calculator performing basic arithmetic with real-time calculation and interactive input handling in JavaScript.",
      highlights: [
        "Performs basic arithmetic with real-time calculation updates",
        "Interactive input handling implemented in JavaScript",
        "Responsive layout adapted cleanly across screen sizes"
      ],
      skills: ["HTML", "CSS", "JavaScript"]
    }
  ] as ProjectItem[],

  internships: [
    {
      num: "#01",
      duration: "1 Month",
      title: "Web Development Intern",
      organization: "CodeBind Technologies",
      location: "Tiruchirappalli, India",
      bullets: [
        "Designed and developed a responsive restaurant website using HTML, CSS, and JavaScript with interactive elements.",
        "Applied web design best practices to improve usability, navigation, and overall user experience; strengthened debugging skills."
      ]
    },
    {
      num: "#02",
      duration: "1 Month",
      title: "Virtual AI Intern (Certified)",
      organization: "Naan Mudhalvan Program",
      location: "Chennai, India",
      bullets: [
        "Learned fundamentals of Artificial Intelligence, Machine Learning concepts, and AI-driven problem-solving.",
        "Gained hands-on exposure to AI workflows, data analysis, and model development through practical assignments."
      ]
    }
  ] as InternshipItem[],

  skills: [
    { code: "HTML", name: "HTML & CSS", category: "Web Development" },
    { code: "JS", name: "JavaScript", category: "Language & Web" },
    { code: "RE", name: "React", category: "Web Development" },
    { code: "ND", name: "Node.js", category: "Web Development" },
    { code: "PY", name: "Python", category: "Programming" },
    { code: "JV", name: "Java", category: "Programming" },
    { code: "SQL", name: "SQL & MySQL", category: "Databases" },
    { code: "MDB", name: "MongoDB", category: "Databases" },
    { code: "GIT", name: "Git & GitHub", category: "Version Control" },
    { code: "N8N", name: "n8n", category: "Workflow Tool" }
  ] as SkillItem[],

  practices: [
    "Agile & Scrum",
    "Debugging",
    "Unit Testing",
    "Integration Testing"
  ],

  education: [
    {
      degree: "Bachelor of Engineering in Computer Science",
      institution: "Aalim Muhammed Salegh College of Engineering",
      period: "01/2023 \u2013 01/2027",
      detail: "CGPA: 7.95 (up to current semester)"
    },
    {
      degree: "SSLC & HSC (Computer & Maths)",
      institution: "Tansri Ubaidullah Matriculation Hr. Sec. School"
    }
  ] as EducationItem[],

  achievements: [
    {
      highlight: "NM Grand Hackathon \u2013 IBM Ascend (Ascendas)",
      prefix: "Participated in the ",
      suffix:
        ", collaborating with a team to build a technology-based solution for a real-world problem under time constraints."
    },
    {
      highlight: "Certified Virtual AI Internship",
      prefix: "Earned a ",
      suffix: " certificate through the Naan Mudhalvan Program."
    },
    {
      highlight: "1-month Web Development Internship",
      prefix: "Completed a ",
      suffix: " at CodeBind Technologies, Tiruchirappalli."
    }
  ],

  projectsPage: {
    kicker: "Portfolio Projects",
    title: "Projects & Practical Web Builds",
    subtext:
      "A focused showcase of the web applications, AI-assisted tools, and responsive interfaces I have built across academic projects and hands-on internships.",
    ctaHeading: "Interested in collaborating or hiring?",
    ctaDescription:
      "I am a final-year Computer Science student looking to apply my web and full-stack development skills in a professional environment."
  },

  contact: {
    heading: "Let\u2019s build something meaningful together.",
    description:
      "Final-year Computer Science student eager to apply web and full-stack development skills and grow as a software developer in a professional environment.",
    email: "Mdashardheen23@gmail.com",
    links: [
      {
        badge: "@",
        label: "Mdashardheen23@gmail.com",
        href: "mailto:Mdashardheen23@gmail.com"
      },
      {
        badge: "#",
        label: "+91 8248458611",
        href: "tel:+918248458611"
      },
      {
        badge: "\u25cb",
        label: "Chennai, India"
      },
      {
        badge: "\u2197",
        label: "github.com/Muhammed-Ashardheen",
        href: "https://github.com/Muhammed-Ashardheen",
        external: true
      },
      {
        badge: "\u2197",
        label: "linkedin.com/in/muhammed-ashardheen",
        href: "https://www.linkedin.com/in/muhammed-ashardheen-843588290?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        external: true
      }
    ] as ContactLinkItem[]
  }
};
