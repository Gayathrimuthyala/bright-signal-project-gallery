export const skillGroups = [
  { title: "Programming Languages", icon: "code", items: ["Python", "C", "SQL"] },
  { title: "Data Science", icon: "database", items: ["NumPy", "Pandas", "Data Analysis", "Data Cleaning"] },
  {
    title: "Machine Learning",
    icon: "brain",
    items: ["Scikit-learn", "Logistic Regression", "Feature Extraction", "TF-IDF", "Predictive Modeling"],
  },
  {
    title: "Data Visualization",
    icon: "chart",
    items: ["Matplotlib", "Data Visualization", "Exploratory Data Analysis"],
  },
  { title: "Development", icon: "server", items: ["Flask", "SQLite", "REST APIs"] },
  { title: "Tools", icon: "wrench", items: ["Git", "GitHub", "VS Code", "Ubuntu Linux"] },
] as const;

export const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Generative AI",
  "Data Science",
  "Deep Learning",
  "Data Analytics",
  "Python Development",
  "Problem Solving",
  "Emerging Technologies",
] as const;

export const projects = [
  {
    art: "bars",
    title: "Product Sentiment Analysis",
    description:
      "A machine learning-based application that analyzes product reviews and identifies customer sentiment. It uses TF-IDF feature extraction and Logistic Regression to classify review sentiment.",
    features: [
      "Product review analysis",
      "Sentiment classification",
      "Review management",
      "Data visualization and summary",
      "CSV export",
    ],
    tags: ["Python", "Flask", "Scikit-learn", "TF-IDF", "Logistic Regression", "SQLite"],
    github: "https://github.com/Gayathrimuthyala/Product_sentimental_Analyzer.git",
  },
  {
    art: "budget",
    title: "Smart Budget Planner",
    description:
      "A web-based budget planner for keeping track of income and expenses, with a dashboard that gives a clear picture of where the money goes.",
    features: ["Income and expense tracking", "Budget dashboard", "Spending overview"],
    tags: ["PHP", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/Gayathrimuthyala/Smart_budget_planner.git",
  },
  {
    art: "hand",
    title: "Sign Language Recognition AI",
    description:
      "An AI-powered system that uses computer vision and machine learning to detect and classify hand gestures from real-time video, converting signs into text to support communication for hearing-impaired users.",
    features: [
      "Real-time hand gesture recognition",
      "Gesture-to-text conversion",
      "Image processing and feature extraction",
      "Model evaluation and optimization",
    ],
    tags: ["Python", "OpenCV", "NumPy", "Computer Vision", "Machine Learning", "Deep Learning"],
    github: "https://github.com/Gayathrimuthyala/Computer-Vision-Sign-Language-Recognition.git",
  },
] as const;

export const goals = [
  {
    icon: "cpu",
    title: "AI/ML Engineer",
    text: "Designing, training and deploying machine learning models that turn data into dependable, real-world intelligent systems.",
  },
  {
    icon: "brain",
    title: "Data Scientist",
    text: "Exploring complex datasets, building predictive models and translating findings into decisions that matter.",
  },
  {
    icon: "line",
    title: "Data Analyst",
    text: "Cleaning, analysing and visualising data to uncover patterns and communicate clear, actionable insights.",
  },
  {
    icon: "terminal",
    title: "Python Developer",
    text: "Writing clean, reliable Python to build applications, APIs and tools that solve practical problems.",
  },
] as const;

export const roles = ["AI/ML Engineer", "Data Scientist", "Python Developer"] as const;
