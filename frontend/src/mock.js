// Mock data for Marmik Tandel's Portfolio
export const portfolioData = {
  personal: {
    name: "Marmik Tandel",
    title: "Data Analyst",
    email: "marmiktandel01@gmail.com",
    phone: "4693829037",
    location: "Dallas, TX",
    relocate: "Open to relocate",
    profileImage: "https://customer-assets.emergentagent.com/job_842472af-9103-41c4-b108-24b12641b832/artifacts/jh97ailw_MT.jpg",
    bio: "Passionate Data Analyst with 4+ years of experience transforming complex data into actionable insights. Currently driving healthcare innovation at CVS Health, previously optimized financial risk models at DMI Finance. Expert in Python, SQL, and machine learning with a track record of improving operational efficiency by 30%+."
  },

  experience: [
    {
      id: 1,
      company: "CVS Health",
      position: "Data Analyst",
      duration: "June 2024 – Present",
      location: "Texas, USA",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neXxlbnwwfHx8fDE3NTg2NDEyNzR8MA&ixlib=rb-4.1.0&q=85",
      highlights: [
        "Collaborated with clinical teams to define KPIs, improving analytics efficiency by 30%",
        "Optimized ETL pipelines reducing data processing time by 40%",
        "Cleaned 1M+ patient records enhancing data accuracy by 35%",
        "Developed predictive models increasing preventive care outreach by 22%",
        "Created Power BI dashboards reducing manual reporting by 25%"
      ],
      technologies: ["Python", "SSIS", "Power BI", "SQL Server", "scikit-learn"]
    },
    {
      id: 2,
      company: "DMI Finance Pvt Ltd",
      position: "Data Analyst",
      duration: "July 2020 – July 2023",
      location: "India",
      image: "https://images.unsplash.com/photo-1523759724146-4ce060fff7be?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5fGVufDB8fHx8MTc1ODc0MDcxOHww&ixlib=rb-4.1.0&q=85",
      highlights: [
        "Built unified datasets from 5+ years of loan and transaction data",
        "Designed ETL pipelines processing 1M+ records monthly, cutting prep time by 40%",
        "Engineered 20+ risk features improving model predictive strength by 35%",
        "Achieved 92% ROC-AUC reducing potential NPAs by 15%",
        "Deployed real-time scoring models on GCP reducing decision time to under 2 hours"
      ],
      technologies: ["Python", "SQL Server", "Google Cloud", "XGBoost", "Tableau"]
    }
  ],

  education: [
    {
      degree: "Master of Science in Business Analytics",
      institution: "East Texas A&M University",
      location: "Commerce, Texas, USA",
      year: "2023-2024"
    },
    {
      degree: "Bachelor of Business Administration in Information Technology",
      institution: "Parul University",
      location: "India",
      year: "2017-2020"
    }
  ],

  skills: [
    {
      category: "Programming Languages",
      items: ["Python", "R", "SQL", "JavaScript"],
      proficiency: 90
    },
    {
      category: "Data Analysis & ML",
      items: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "XGBoost"],
      proficiency: 95
    },
    {
      category: "Visualization & BI",
      items: ["Tableau", "Power BI", "Matplotlib", "Seaborn", "QlikView"],
      proficiency: 85
    },
    {
      category: "Cloud & Databases",
      items: ["AWS", "Google Cloud", "SQL Server", "MongoDB", "BigQuery"],
      proficiency: 80
    },
    {
      category: "Tools & Frameworks",
      items: ["Git", "Docker", "Jupyter", "Excel", "SSIS"],
      proficiency: 75
    }
  ],

  projects: [
    {
      id: 1,
      title: "Healthcare Predictive Analytics",
      category: "Healthcare",
      description: "Developed ML models to identify high-risk patients using EHR data, increasing preventive care outreach by 22%",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neXxlbnwwfHx8fDE3NTg2NDEyNzV8MA&ixlib=rb-4.1.0&q=85",
      technologies: ["Python", "scikit-learn", "Power BI", "SQL Server"],
      achievements: ["22% increase in care outreach", "HIPAA compliant", "Real-time scoring"]
    },
    {
      id: 2,
      title: "Credit Risk ML Platform",
      category: "Finance",
      description: "Built machine learning platform for credit risk assessment achieving 92% ROC-AUC and reducing NPAs by 15%",
      image: "https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg",
      technologies: ["Python", "XGBoost", "Google Cloud", "Tableau"],
      achievements: ["92% ROC-AUC", "15% NPA reduction", "Real-time scoring"]
    },
    {
      id: 3,
      title: "ETL Pipeline Optimization",
      category: "Data Engineering",
      description: "Optimized data processing pipelines handling 1M+ records monthly, reducing processing time by 40%",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDB8fHx8MTc1ODc0MDcwMnww&ixlib=rb-4.1.0&q=85",
      technologies: ["Python", "SSIS", "SQL Server", "pandas"],
      achievements: ["40% faster processing", "1M+ records/month", "Automated workflows"]
    },
    {
      id: 4,
      title: "Interactive Analytics Dashboard",
      category: "Visualization",
      description: "Created comprehensive dashboards for executive decision-making, reducing manual reporting by 25%",
      image: "https://images.unsplash.com/photo-1748609160056-7b95f30041f0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDB8fHx8MTc1ODc0MDcwMnww&ixlib=rb-4.1.0&q=85",
      technologies: ["Power BI", "Tableau", "SQL", "Python"],
      achievements: ["25% less manual work", "Real-time insights", "Executive adoption"]
    }
  ],

  certifications: [
    {
      name: "Google Data Analytics Professional Certificate",
      issuer: "Google",
      year: "2024",
      credentialId: "GDA-2024-MT"
    },
    {
      name: "CS50: Introduction to Computer Science",
      issuer: "Harvard University",
      year: "2023",
      credentialId: "CS50-2023-MT"
    }
  ],

  testimonials: [
    {
      name: "Sarah Johnson",
      position: "Senior Data Scientist, CVS Health",
      content: "Marmik's analytical skills and attention to detail are exceptional. His predictive models have significantly improved our patient care initiatives.",
      rating: 5
    },
    {
      name: "Raj Patel",
      position: "Team Lead, DMI Finance",
      content: "Outstanding work on our credit risk platform. Marmik's ML models saved us millions by accurately predicting defaults.",
      rating: 5
    }
  ]
};

export const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" }
];

export const projectCategories = [
  "All",
  "Healthcare",
  "Finance", 
  "Data Engineering",
  "Visualization"
];