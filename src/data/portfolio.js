export const personalInfo = {
  name: "Muhammad Arham",
  title: "Full-Stack Developer & ML Engineer",
  location: "Faisalabad, Punjab, Pakistan",
  email: "muhammadarham0372@gmail.com",
  linkedin: "https://linkedin.com/in/muhammad-arham-b342062a0",
  github: "https://github.com/marhambhatti",
  portfolio: "https://muhammadarhamportfolio.vercel.app",
};

export const about = `Motivated Software Engineering student (BSSE) at the University of Central Punjab, specializing in full-stack MERN development, Java OOP, and Machine Learning with Scikit-learn and TensorFlow. Hands-on experience building end-to-end systems including AI-powered platforms, ERP backends, and desktop applications. Passionate about delivering efficient, scalable, and production-ready software.`;

export const education = {
  institution: "University of Central Punjab (UCP), Lahore",
  degree: "Bachelor of Science in Software Engineering (BSSE)",
  cgpa: "3.04",
  period: "Oct 2023 – Jul 2027",
  coursework: [
    "Applied Machine Learning",
    "Software Construction & Development",
    "Computer Communications & Networks",
    "Advanced Web Development",
    "Formal Methods in Software Engineering",
    "Human-Computer Interaction",
    "Operating Systems",
  ],
};

export const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "JavaScript", level: 90, icon: "SiJavascript" },
      { name: "Java", level: 85, icon: "FaJava" },
      { name: "Python", level: 88, icon: "SiPython" },
      { name: "SQL", level: 82, icon: "SiMysql" },
    ],
  },
  {
    title: "Frameworks & Tools",
    skills: [
      { name: "React", level: 90, icon: "SiReact" },
      { name: "Node.js", level: 88, icon: "SiNodedotjs" },
      { name: "MongoDB", level: 85, icon: "SiMongodb" },
      { name: "Express.js", level: 87, icon: "SiExpress" },
      { name: "Flask", level: 84, icon: "SiFlask" },
      { name: "Tailwind CSS", level: 88, icon: "SiTailwindcss" },
      { name: "React Native", level: 75, icon: "SiReact" },
      { name: "Git/GitHub", level: 90, icon: "SiGithub" },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "TensorFlow", level: 82, icon: "SiTensorflow" },
      { name: "PyTorch", level: 78, icon: "SiPytorch" },
      { name: "Scikit-learn", level: 85, icon: "SiScikitlearn" },
      { name: "Hugging Face", level: 80, icon: "SiHuggingface" },
      { name: "NumPy & Pandas", level: 88, icon: "SiNumpy" },
      { name: "CNN & NLP", level: 80, icon: "SiTensorflow" },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "ML Studio",
    subtitle: "Unified AI & ML Inference Platform",
    year: "2026",
    github: "https://github.com/marhambhatti/ML_Studio",
    description:
      "Full-stack AI platform integrating 9 ML modules — K-Means, DBSCAN, CNN Image Classification, Voice Sentiment Analysis, Voice QA, GPT-2 Text Generation, English→Urdu Translation, NER, and Apriori Association Rule Mining with real-time visualization.",
    highlights: [
      "CNN classification with TensorFlow & Hugging Face Transformers",
      "End-to-end inference pipeline from upload to result rendering",
      "K-Means & DBSCAN clustering with live visualization",
    ],
    tech: ["Python", "Flask", "TensorFlow", "PyTorch", "Scikit-learn", "Hugging Face"],
    featured: true,
  },
  {
    id: 2,
    title: "SlideWise AI",
    subtitle: "Slide & Document Explainer Platform",
    year: "2026",
    github: "https://github.com/marhambhatti/Slides-Explainer",
    description:
      "Flask web app that converts .pptx, .ppt, .pdf, and .docx files into slide-by-slide AI explanations using Groq's Llama 3.3 70B with multi-format parsing and persistent history tracking.",
    highlights: [
      "Custom binary .ppt parser for legacy PowerPoint 97–2003 (OLE format)",
      "Drag-and-drop upload with light/dark mode & JSON history storage",
      "Production-ready Gunicorn/WSGI deployment architecture",
    ],
    tech: ["Python", "Flask", "Groq API", "Jinja2", "olefile"],
    featured: true,
  },
  {
    id: 3,
    title: "SME ERP Backend System",
    subtitle: "Enterprise Resource Planning API",
    year: "2025",
    github: "https://github.com/marhambhatti/Small-to-Medium-Enterprises-ERP-With-Nod-JS-Express-Js",
    description:
      "Complete SME ERP backend with 8 integrated modules — Authentication, Inventory, Sales, Purchases, Suppliers, Departments, Users, and Finance with automated real-time stock & finance management.",
    highlights: [
      "JWT authentication with RBAC (Admin/Manager/Employee roles)",
      "8 Mongoose models with auto-generated transaction numbers",
      "Live revenue & expense tracking on every transaction",
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "JWT", "bcrypt", "Passport.js"],
    featured: false,
  },
  {
    id: 4,
    title: "Expense Splitter",
    subtitle: "Java Desktop Application",
    year: "2025",
    github: "https://github.com/marhambhatti/ExpenseSplitter",
    description:
      "Multi-user expense management desktop app using Java Swing and MySQL 8.0 with MVC architecture, DAO & Singleton patterns, and 3 bill-split strategies via the Strategy pattern.",
    highlights: [
      "Equal, Custom & Percentage-based split strategies",
      "CSV ledger export with date-range filtering",
      "FlatLaf 3.7.1 UI with FontAwesome 5 icons",
    ],
    tech: ["Java", "Java Swing", "MySQL", "MVC", "FlatLaf"],
    featured: false,
  },
];

export const certifications = [
  {
    title: "HackerRank Certificate",
    subtitle: "Coding (Problem Solving / Programming)",
  },
];

export const activities = [
  "Participated in UCP Hackathon (2023/2024)",
  "Built and trained supervised ML models (KNN, Naive Bayes, SVM, Linear Regression) with Scikit-learn",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
