// data.js
// Exporting data centrally so components just focus on rendering the UI.
// This is exactly how data fetched from an API would look!

export const heroData = {
  name: "Amit Badoni",
  headline: "Aspiring Software Development Engineer (SDE) | Competitive Programmer",
  github: "https://github.com/its-AmitB/",
  linkedin: "https://www.linkedin.com/in/amit-badoni-software-engineer/"
};

export const academicData = [
  {
    id: 1,
    degree: "Bachelor of Technology in Computer Science Engineering",
    institution: "Chandigarh Engineering College",
    duration: "Expected July 2027",
    score: "CGPA: 9.30",
    highlight: true // We flag this to apply a distinct style
  },
  {
    id: 2,
    degree: "Class 12th (CBSE)",
    institution: "Max Arthur Macauliffe Senior Secondary School",
    duration: "2023",
    score: "93.6%",
    highlight: false
  },
  {
    id: 3,
    degree: "Class 10th (CBSE)",
    institution: "Max Arthur Macauliffe Senior Secondary School",
    duration: "2021",
    score: "92.0%",
    highlight: false
  }
];

export const coreSubjectsData = [
  "Object-Oriented Programming (OOPs)",
  "Operating Systems (OS)",
  "Computer Networks (CN)",
  "Database Management Systems (DBMS)",
  "Data Structures & Algorithms (DSA)"
];

export const codingData = {
  summary: "Solved 1000+ DSA problems across various platforms.",
  profiles: [
    { id: 1, platform: "LeetCode", rating: "1800+ Rating", details: "(Top 10% globally)", url: "#" },
    { id: 2, platform: "HackerRank", rating: "5-Star Rating", details: "", url: "#" },
    { id: 3, platform: "CodeChef", rating: "1500+ Rating", details: "", url: "#" },
    { id: 4, platform: "GeeksforGeeks", rating: "1731 Max Rating", details: "", url: "#" },
    { id: 5, platform: "Codeforces", rating: "Pupil", details: "", url: "#" }
  ]
};

export const projectsExperienceData = [
  {
    id: 1,
    type: "Experience",
    title: "Software Engineering Intern",
    entity: "Infosys Springboard",
    description: "AI legal assistant & API development."
  },
  {
    id: 2,
    type: "Project",
    title: "Product Data Management (PDM)",
    entity: "Node.js, Express, MongoDB",
    description: "Node.js, Express, MongoDB dashboard."
  },
  {
    id: 3,
    type: "Project",
    title: "DijkstraFlow Live Pathfinding Visualizer",
    entity: "Node.js, C++",
    description: "Built with Node.js and C++."
  }
];

export const contactData = {
  email: "amitbadoniofficial@gmail.com",
  phone: "+91 9464123220"
};
