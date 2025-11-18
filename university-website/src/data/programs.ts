import { Program, School } from '@/types'

export const schools: School[] = [
  {
    id: "engineering",
    name: "School of Engineering & Engineering Technology",
    description: "Leading the way in engineering education and innovation with state-of-the-art facilities and world-class faculty.",
    dean: "Prof. Adebayo Ogundimu",
    programs: [],
    faculty_count: 180,
    student_count: 8500,
    image: "/images/schools/engineering.jpg",
    slug: "engineering"
  },
  {
    id: "computing",
    name: "School of Computing",
    description: "Pioneering computer science education and research in artificial intelligence, cybersecurity, and software engineering.",
    dean: "Prof. Funmilayo Adebisi",
    programs: [],
    faculty_count: 95,
    student_count: 4200,
    image: "/images/schools/computing.jpg",
    slug: "computing"
  },
  {
    id: "environmental",
    name: "School of Environmental Technology",
    description: "Advancing sustainable development through innovative environmental solutions and urban planning.",
    dean: "Prof. Olumide Akinyemi",
    programs: [],
    faculty_count: 120,
    student_count: 3800,
    image: "/images/schools/environmental.jpg",
    slug: "environmental"
  },
  {
    id: "agriculture",
    name: "School of Agriculture & Agricultural Technology",
    description: "Transforming agriculture through technology and sustainable farming practices for food security.",
    dean: "Prof. Kehinde Oladele",
    programs: [],
    faculty_count: 110,
    student_count: 3500,
    image: "/images/schools/agriculture.jpg",
    slug: "agriculture"
  },
  {
    id: "earth-sciences",
    name: "School of Earth & Mineral Sciences",
    description: "Exploring earth's resources and environmental systems for sustainable development and energy solutions.",
    dean: "Prof. Biodun Oyekunle",
    programs: [],
    faculty_count: 85,
    student_count: 2800,
    image: "/images/schools/earth-sciences.jpg",
    slug: "earth-sciences"
  },
  {
    id: "management",
    name: "School of Management Technology",
    description: "Developing innovative leaders and entrepreneurs for the technology-driven business world.",
    dean: "Prof. Folake Adeyemi",
    programs: [],
    faculty_count: 75,
    student_count: 3200,
    image: "/images/schools/management.jpg",
    slug: "management"
  }
]

export const featuredPrograms: Program[] = [
  {
    id: "computer-science",
    name: "Computer Science",
    degree: "Bachelor",
    school: "School of Computing",
    duration: "4 years",
    description: "Comprehensive program covering software development, artificial intelligence, data science, and cybersecurity.",
    requirements: [
      "5 O'Level credits including Mathematics, English, and Physics",
      "JAMB score of 250 and above",
      "Post-UTME screening"
    ],
    career_prospects: [
      "Software Engineer",
      "Data Scientist",
      "Cybersecurity Analyst",
      "AI/ML Engineer",
      "Product Manager"
    ],
    slug: "computer-science"
  },
  {
    id: "mechanical-engineering",
    name: "Mechanical Engineering",
    degree: "Bachelor",
    school: "School of Engineering & Engineering Technology",
    duration: "5 years",
    description: "Comprehensive engineering program focusing on design, manufacturing, and mechanical systems.",
    requirements: [
      "5 O'Level credits including Mathematics, English, Physics, and Chemistry",
      "JAMB score of 260 and above",
      "Post-UTME screening"
    ],
    career_prospects: [
      "Mechanical Engineer",
      "Design Engineer",
      "Manufacturing Engineer",
      "Project Manager",
      "Research Engineer"
    ],
    slug: "mechanical-engineering"
  },
  {
    id: "architecture",
    name: "Architecture",
    degree: "Bachelor",
    school: "School of Environmental Technology",
    duration: "6 years",
    description: "Professional program in architectural design, urban planning, and sustainable building practices.",
    requirements: [
      "5 O'Level credits including Mathematics, English, and Physics",
      "JAMB score of 240 and above",
      "Portfolio submission and interview"
    ],
    career_prospects: [
      "Architect",
      "Urban Planner",
      "Interior Designer",
      "Construction Manager",
      "Sustainability Consultant"
    ],
    slug: "architecture"
  },
  {
    id: "agricultural-engineering",
    name: "Agricultural Engineering",
    degree: "Bachelor",
    school: "School of Agriculture & Agricultural Technology",
    duration: "5 years",
    description: "Innovative program combining engineering principles with agricultural technology and sustainability.",
    requirements: [
      "5 O'Level credits including Mathematics, English, Physics, Chemistry, and Biology/Agricultural Science",
      "JAMB score of 230 and above",
      "Post-UTME screening"
    ],
    career_prospects: [
      "Agricultural Engineer",
      "Farm Manager",
      "Food Processing Engineer",
      "Irrigation Specialist",
      "Agricultural Consultant"
    ],
    slug: "agricultural-engineering"
  }
]