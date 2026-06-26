export const personalInfo = {
  name: "Muhammad Arham",
  title: "Full-Stack Developer & ML Engineer",
  location: "Lahore, Punjab, Pakistan",
  email: "muhammadarham0372@gmail.com",
  phone: "+92-345-9725016",
  linkedin: "https://linkedin.com/in/muhammad-arham-b342062a0",
  github: "https://github.com/marhambhatti",
  portfolio: "https://arhambhatti.vercel.app",
};

export const about = `Motivated Software Engineering student (BSSE) at the University of Central Punjab, specializing in full-stack MERN development, Java OOP, and Machine Learning with Scikit-learn and TensorFlow. Hands-on experience building end-to-end systems including AI-powered platforms, ERP backends, and desktop applications. Passionate about delivering efficient, scalable, and production-ready software.`;

export const education = {
  institution: "University of Central Punjab (UCP), Lahore",
  degree: "Bachelor of Science in Software Engineering (BSSE)",
  cgpa: "3.04",
  period: "Oct 2023 – Jul 2027",
  coursework: [
    "Applied Machine Learning",
    "Advanced Web Development",
    "Operating Systems",
    "Computer Communications & Networks",
    "Software Construction & Development",
    "Formal Methods in Software Engineering",
    "Human-Computer Interaction",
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
      { name: "FastAPI", level: 78, icon: "SiFastapi" },
      { name: "Tailwind CSS", level: 88, icon: "SiTailwindcss" },
      { name: "Git/GitHub", level: 90, icon: "SiGithub" },
      { name: "Postman", level: 85, icon: "SiPostman" },
      { name: "Figma", level: 72, icon: "SiFigma" },
      { name: "JWT Auth", level: 85, icon: "SiJsonwebtokens" },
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
      { name: "TF-IDF", level: 82, icon: "SiPython" },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Expense Splitter",
    subtitle: "Java Desktop Application",
    year: "2025",
    github: "https://github.com/marhambhatti/ExpenseSplitter",
    description:
      "Multi-user expense management desktop app using Java Swing and MySQL 8.0 with MVC architecture, DAO & Singleton patterns, and 3 bill-split strategies via the Strategy pattern.",
    highlights: [
      "Equal, Custom & Percentage-based split strategies via Strategy pattern; full CRUD with secure authentication and real-time balance tracking.",
      "CSV ledger export with date-range filtering and polished FlatLaf 3.7.1 UI with FontAwesome 5 icons.",
      "Built with Maven; core split logic covered by JUnit 5 unit tests; packaged as executable JAR for cross-platform deployment.",
    ],
    tech: ["Java", "Java Swing", "MySQL", "MVC", "FlatLaf", "Maven", "JUnit 5"],
    featured: false,
  },
  {
    id: 2,
    title: "ML Studio",
    subtitle: "Unified AI & ML Inference Platform",
    year: "2026",
    github: "https://github.com/marhambhatti/ML_Studio",
    description:
      "Full-stack AI platform using Flask with 9 AI/ML modules — Computer Vision, NLP, Speech Processing, Data Mining; CNN image classification, GPT-2 text generation, En→Ur translation, NER via Hugging Face.",
    highlights: [
      "K-Means & DBSCAN clustering with real-time visualization and Apriori association rule mining — end-to-end inference pipeline from data upload to result rendering.",
      "Integrated sentiment analysis (VADER) and speech-to-text (Whisper) modules; unified tabbed dashboard with session-based upload history.",
      "CNN classification with TensorFlow & Hugging Face Transformers; GPT-2 text generation and English→Urdu translation modules.",
    ],
    tech: ["Python", "Flask", "TensorFlow", "PyTorch", "Scikit-learn", "Hugging Face"],
    featured: true,
  },
  {
    id: 3,
    title: "SME ERP Backend System",
    subtitle: "Enterprise Resource Planning API",
    year: "2025",
    github: "https://github.com/marhambhatti/Small-to-Medium-Enterprises-ERP-With-Nod-JS-Express-Js",
    description:
      "Node.js/Express.js/MongoDB backend with 8 modules (Auth, Inventory, Sales, Purchases, Finance & more); JWT + RBAC (Admin/Manager/Employee), auto stock updates on every transaction.",
    highlights: [
      "8 Mongoose models with schema validation, bcrypt password hashing, and live revenue/expense tracking via a dedicated Finance module.",
      "Designed 40+ RESTful endpoints with consistent JSON response schemas; tested via Postman collections with dev/prod environment switching.",
      "JWT authentication with RBAC (Admin/Manager/Employee roles); auto-generated transaction numbers on every sale/purchase.",
    ],
    tech: ["Node.js", "Express.js", "MongoDB", "JWT", "bcrypt", "Passport.js"],
    featured: false,
  },
  {
    id: 4,
    title: "SlideWise AI",
    subtitle: "Slide & Document Explainer Platform",
    year: "2026",
    github: "https://github.com/marhambhatti/Slides-Explainer",
    description:
      "Flask web app converting .pptx/.ppt/.pdf/.docx into slide-by-slide AI explanations via Groq's Llama 3.3 70B; custom OLE binary .ppt parser for legacy PowerPoint 97–2003 support.",
    highlights: [
      "Drag-and-drop upload, light/dark mode toggle, and persistent JSON history; production-ready deployment via Gunicorn/WSGI.",
      "Dedicated settings page for API key management and a history page with session-based multi-file support.",
      "Clean route separation with Jinja2 templating; custom binary .ppt parser for legacy PowerPoint 97–2003 (OLE format).",
    ],
    tech: ["Python", "Flask", "Groq API", "Jinja2", "olefile"],
    featured: true,
  },
  {
    id: 5,
    title: "Fake News Detection AI",
    subtitle: "React + FastAPI NLP Classifier",
    year: "2026",
    github: "https://github.com/marhambhatti/Fake-News-Detection",
    description:
      "React + FastAPI full-stack NLP app classifying news as Real/Fake with a confidence score; Logistic Regression + TF-IDF achieving 98.35% accuracy, 98% precision/recall.",
    highlights: [
      "Model serialized with Joblib, served via FastAPI with Pydantic schema validation and Swagger docs; React frontend with Axios + Tailwind CSS.",
      "Performed EDA on 44K+ article dataset with class distribution analysis; evaluated via confusion matrix, ROC-AUC curve, and cross-validation.",
      "Logistic Regression + TF-IDF pipeline achieving 98.35% accuracy and 98% precision/recall on test set.",
    ],
    tech: ["Python", "FastAPI", "React", "Scikit-learn", "TF-IDF", "Tailwind CSS", "Joblib"],
    featured: true,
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