// Portfolio content data - Easy to customize!
// Update this file to change your portfolio content

export const personalInfo = {
    name: "Swastik Aryan",
    headline: "AI & Data Science Intern",
    tagline: "Machine Learning • Data Analysis • LLM Applications",
    location: "IIIT Sri City, Andhra Pradesh",
    email: "thisisswastik@gmail.com",
    summary: `AI & Data Science undergraduate with hands-on experience building machine learning models, data analysis pipelines, and LLM-powered applications. Strong foundation in Python, statistics, and applied ML, with practical exposure to real-world datasets, automation, and end-to-end project execution. Actively seeking internship opportunities to apply data-driven problem-solving skills in a production environment.`,
};

export const socialLinks = {
    github: "https://github.com/thisisswastik",
    linkedin: "https://www.linkedin.com/in/swastik-aryan-01a3522b5/",
    email: "mailto:thisisswastik@gmail.com",
};

export const skills = {
    "Programming Languages": ["Python", "SQL", "JavaScript", "Bash"],
    "Frameworks & Libraries": [
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Matplotlib",
        "Seaborn",
        "Flask",
        "FastAPI",
        "Streamlit",
        "React",
    ],
    "ML / AI Tools": [
        "TensorFlow",
        "PyTorch",
        "LangChain",
        "LangGraph",
        "Gemini API",
        "OpenAI API",
        "Hugging Face",
        "Prompt Engineering",
    ],
    "Computer Vision": [
        "OpenCV",
        "Image Preprocessing",
        "OCR Pipelines",
        "Vision LLM Workflows",
    ],
    "Databases": ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
    "Cloud & DevOps": ["AWS (EC2, S3)", "Docker", "Git & GitHub", "Linux", "CI/CD"],
    "Other Skills": [
        "Data Cleaning & EDA",
        "REST API Development",
        "Web Scraping",
        "Document Processing",
        "NLP",
        "Agentic AI Systems",
        "Model Evaluation",
    ],
};

export const projects = [
    {
        title: "Real-Time Stress Detection via Facial Analysis",
        description:
            "Built a real-time computer vision system to detect stress levels from facial expressions using a CNN-based model. The system processes live webcam input and performs low-latency inference for continuous monitoring.",
        techStack: ["Python", "TensorFlow", "OpenCV"],
        github: "https://github.com/thisisswastik/real-time-stress-detection",
        demo: null,
        impact:
            "Achieved 89% model accuracy on 35K+ facial images (8% above baseline) and maintained sub-2s inference latency in real-time deployment, tested across 100+ users.",
    },
    {
        title: "Amazon Product Review Sentiment Analyzer",
        description:
            "Developed an NLP-based sentiment analysis system to classify Amazon product reviews and extract customer sentiment trends across multiple product categories.",
        techStack: ["Python", "Scikit-learn", "NLP", "Streamlit", "BeautifulSoup"],
        github: "https://github.com/thisisswastik/amazon-review-sentiment-analyzer",
        demo: null,
        impact:
            "Achieved 90% sentiment classification accuracy on 50K+ reviews and reduced manual review analysis time by ~70% through automated data collection and preprocessing optimizations.",
    },
    {
        title: "VoiceCoach — AI-Powered Presentation Coach",
        description:
            "Built an AI-driven presentation coaching system that provides real-time feedback on speech delivery, tone, pace, and content quality using audio analysis and LLM-based recommendations.",
        techStack: ["Python", "Streamlit", "Whisper", "Gemini API"],
        github: "https://github.com/thisisswastik/voicecoach",
        demo: "https://voicecoach.vercel.app",
        impact:
            "Improved user presentation quality by 30%+ through real-time feedback and actionable suggestions.",
    },
];

export const experience = [
    {
        company: "Point9",
        role: "AI Engineer Intern",
        duration: "May 2025 – Present",
        location: "Remote",
        responsibilities: [
            "Designed and built hybrid AI systems combining rule-based logic with LLM-driven natural language interfaces for data retrieval and editing.",
            "Developed multiple task-specific NLP agents (translation, transliteration, NER, OCR, document parsing) to automate document-centric workflows.",
            "Implemented scalable tool orchestration pipelines enabling dynamic tool invocation via agent-based architectures.",
            "Worked closely with production constraints including logging, validation, latency optimization, and system reliability.",
        ],
        achievements: [
            "Built a hybrid rule engine enabling 100% user-controlled data interaction via NLP queries and file uploads.",
            "Developed 10+ micro NLP agents, significantly reducing manual workflow effort.",
            "Engineered scalable pipelines handling 1M+ requests/month with 99.2% uptime and ~35% lower latency.",
            "Deployed systems using Docker and AWS, ensuring production stability and maintainability.",
        ],
    },
];

export const education = [
    {
        degree: "B.Tech in Artificial Intelligence & Data Science",
        institution: "Indian Institute of Information Technology, Sri City",
        location: "Andhra Pradesh, India",
        duration: "2023 – 2027",
        specialization: "Artificial Intelligence, Machine Learning, and Data Science",
    },
];

export const achievements = [
    {
        title: "Finalist – HackData 2025",
        description:
            "Selected among the top 1% (1,400+ participants) for building an AI-driven analytics solution addressing real-world data problems.",
        icon: "trophy",
    },
];

export const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
];
