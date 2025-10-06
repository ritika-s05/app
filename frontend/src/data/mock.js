export const mockData = {
  personal: {
    name: "Ritika Sisodiya",
    title: "AI & Data Engineer",
    tagline: "Transforming Data into Intelligent Solutions",
    description: "Passionate AI-Data enthusiast with 2+ years of professional experience, building intelligent systems that help companies make data-driven, AI-powered decisions.",
    email: "sisodiyaa.ritikaa@gmail.com",
    phone: "(818)-319-7925",
    linkedin: "https://www.linkedin.com/in/ritikaa-s",
    location: "California, USA",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b442?w=400&h=400&fit=crop&crop=face"
  },
  
  experience: [
    {
      id: 1,
      title: "IT Business Analyst",
      company: "Mutual Groups",
      location: "California, USA",
      duration: "May 2025 – Aug 2025",
      type: "Data Analytics & AI",
      achievements: [
        "Developed AI-enabled CRM workflow automations using Python and SQL, reducing manual steps and increasing operational efficiency by 73%",
        "Implemented data wrangling, data auditing, and post-hoc analysis on 3,000+ financial records, improving retention strategies and decision-making by 60%",
        "Resolved 150+ support tickets at 95% CSAT; fed root-cause insights back into models and roadmaps"
      ],
      technologies: ["Python", "SQL", "CRM Automation", "Data Analytics"]
    },
    {
      id: 2,
      title: "Product Market Analyst",
      company: "Bynry, Inc",
      location: "Pune, India",
      duration: "Jan 2024 – June 2024",
      type: "Data Analytics & BI",
      achievements: [
        "Analyzed 12,000+ records with predictive modeling, A/B testing, and causal inference, boosting targeting precision by 78%",
        "Built BI dashboards and self-serve analytics (Python, Tableau) to inform product and marketing decisions",
        "Executed SQL-driven segmentation and statistical analysis to identify high-value cohorts, driving 40% revenue growth"
      ],
      technologies: ["Python", "Tableau", "SQL", "Predictive Modeling", "A/B Testing"]
    },
    {
      id: 3,
      title: "Artificial Intelligence Researcher",
      company: "AI India Innovations",
      location: "Pune, India",
      duration: "June 2023 – Dec 2023",
      type: "AI/ML Research",
      achievements: [
        "Developed real-time gas-cylinder detection using computer vision (CNNs, NVIDIA video analytics), achieving 90% detection accuracy",
        "Reduced false detections by 78% via model tuning and LLM-assisted validation, improving industrial automation reliability",
        "Delivered technical documentation and exec readouts to align AI strategy, adoption, and roadmap"
      ],
      technologies: ["Computer Vision", "CNNs", "NVIDIA Analytics", "PyTorch", "LLM"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "Agentic AI Chatbot System",
      category: "AI/ML",
      description: "Advanced conversational AI system with RAG capabilities and agentic reasoning for enterprise applications",
      technologies: ["LLM", "RAG", "Agentic AI", "Python", "Vector DB"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      github: "#",
      demo: "#",
      featured: true
    },
    {
      id: 2,
      title: "Mental Health Feature Detection",
      category: "ML/Analytics",
      description: "ML-powered system using neural networks to detect mental health indicators with 85% accuracy",
      technologies: ["Machine Learning", "Neural Networks", "Python", "scikit-learn"],
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
      github: "#",
      demo: "#",
      featured: true
    },
    {
      id: 3,
      title: "Custom GPT Model Development",
      category: "AI/NLP",
      description: "Built custom GPT-based text classifier on 50K+ samples with 85% accuracy and optimized pipelines",
      technologies: ["NLP", "GPT", "PyTorch", "Transformers"],
      image: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?w=600&h=400&fit=crop",
      github: "#",
      demo: "#",
      featured: true
    },
    {
      id: 4,
      title: "Airline Database Management",
      category: "Database",
      description: "Comprehensive RDBMS solution with ER diagrams, SQL queries, and Oracle database optimization",
      technologies: ["Oracle DB", "SQL", "RDBMS", "Database Design"],
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop",
      github: "#",
      demo: "#",
      featured: false
    },
    {
      id: 5,
      title: "Human Activity Recognition",
      category: "Computer Vision",
      description: "Computer vision system for real-time human activity detection using ML algorithms and data analysis",
      technologies: ["Computer Vision", "ML Algorithms", "Data Analysis", "OpenCV"],
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      github: "#",
      demo: "#",
      featured: false
    },
    {
      id: 6,
      title: "Smart Urban Farming System",
      category: "IoT/Analytics",
      description: "IoT-enabled farming system with data analytics, sensors integration, and automated monitoring",
      technologies: ["IoT", "Data Analytics", "Sensors", "Python"],
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=400&fit=crop",
      github: "#",
      demo: "#",
      featured: false
    }
  ],

  skills: {
    "Programming Languages": {
      items: ["Python", "SQL", "R"],
      level: 90
    },
    "AI/ML Frameworks": {
      items: ["PyTorch", "TensorFlow", "scikit-learn", "Transformers"],
      level: 85
    },
    "Cloud Platforms": {
      items: ["AWS (S3, EC2, RDS)", "Azure ML", "Google Cloud Platform"],
      level: 80
    },
    "Data Analytics": {
      items: ["Tableau", "Power BI", "Statistics", "A/B Testing"],
      level: 88
    },
    "Databases": {
      items: ["Oracle", "SQL", "NoSQL", "Data Warehousing"],
      level: 82
    },
    "Data Engineering": {
      items: ["ETL", "Data Pipelines", "API Integration", "Automation"],
      level: 85
    }
  },

  education: [
    {
      degree: "Master of Science in Information Systems",
      institution: "California State University Long Beach",
      duration: "Aug 2024 – May 2026",
      gpa: "3.60",
      coursework: ["Machine Learning", "Data Science", "Business Intelligence", "Statistics", "Deep Learning"]
    },
    {
      degree: "Bachelor of Technology in Electronics and Telecommunication",
      institution: "Vishwakarma Institute of Technology, Pune University",
      duration: "Nov 2020 – May 2024", 
      gpa: "3.48",
      coursework: ["Internet of Things", "Financial Analysis", "Computer Vision", "Data Structures"]
    }
  ],

  publications: [
    {
      title: "Smart Urban Farming System",
      journal: "IEEE Xplore Library",
      date: "December 2022",
      description: "Research on IoT-enabled urban farming with data analytics and automated monitoring systems"
    },
    {
      title: "Computer Vision based Activity Recognition",
      journal: "IEEE Xplore Library", 
      date: "April 2023",
      description: "Advanced computer vision techniques for real-time human activity recognition and analysis"
    }
  ],

  achievements: [
    {
      title: "Finalist - Alteryx Datathon 2024",
      organization: "CSU Fullerton",
      date: "2024",
      description: "Selected as finalist in competitive data analytics competition"
    },
    {
      title: "Finalist - Smart India Hackathon",
      organization: "Government of India",
      date: "2023-2024", 
      description: "Qualified to finals of national-level innovation hackathon"
    }
  ],

  interests: [
    "Dancing & Choreography",
    "Hiking & Adventure Sports", 
    "Finance & Investment Learning",
    "Continuous Learning & Knowledge Sharing"
  ],

  testimonials: [
    {
      name: "Dr. Sarah Johnson",
      role: "Professor, Data Science",
      company: "CSULB",
      text: "Ritika demonstrates exceptional analytical skills and innovative thinking in AI applications.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b442?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Michael Chen", 
      role: "Senior Data Scientist",
      company: "Tech Innovations",
      text: "Her work on predictive modeling and machine learning is truly impressive and impactful.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    }
  ]
};