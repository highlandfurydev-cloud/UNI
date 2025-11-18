import { NewsItem, Event } from '@/types'

export const newsItems: NewsItem[] = [
  {
    id: "1",
    title: "University Launches New AI Research Center",
    excerpt: "State-of-the-art facility will focus on artificial intelligence applications in agriculture, healthcare, and sustainable development.",
    content: "The university has officially launched its new Artificial Intelligence Research Center, a ₦5 billion facility that will serve as a hub for cutting-edge AI research and development. The center features advanced computing infrastructure, machine learning laboratories, and collaborative spaces for researchers and industry partners.",
    image: "/images/news/ai-center.jpg",
    date: "2024-11-15",
    category: "Research",
    slug: "university-launches-new-ai-research-center",
    featured: true
  },
  {
    id: "2",
    title: "International Partnership with MIT Announced",
    excerpt: "New collaboration will enable student and faculty exchanges, joint research projects, and technology transfer initiatives.",
    content: "The university has signed a comprehensive partnership agreement with the Massachusetts Institute of Technology (MIT) to enhance academic collaboration and research excellence. This partnership will provide opportunities for student exchanges, joint degree programs, and collaborative research in emerging technologies.",
    image: "/images/news/mit-partnership.jpg",
    date: "2024-11-10",
    category: "International",
    slug: "international-partnership-with-mit-announced",
    featured: true
  },
  {
    id: "3",
    title: "Students Win National Innovation Competition",
    excerpt: "Engineering students develop solar-powered water purification system, earning ₦10 million in funding for commercialization.",
    content: "A team of final-year engineering students has won the National Innovation Challenge with their revolutionary solar-powered water purification system. The innovative solution addresses water scarcity issues in rural communities and has attracted significant interest from investors and development organizations.",
    image: "/images/news/innovation-win.jpg",
    date: "2024-11-05",
    category: "Student Achievement",
    slug: "students-win-national-innovation-competition",
    featured: false
  },
  {
    id: "4",
    title: "New Sustainable Campus Initiative Launched",
    excerpt: "University commits to carbon neutrality by 2030 through renewable energy, waste reduction, and green building practices.",
    content: "The university has launched an ambitious sustainability initiative aimed at achieving carbon neutrality by 2030. The comprehensive program includes solar energy installations, waste reduction measures, sustainable transportation options, and green building standards for all new construction projects.",
    image: "/images/news/sustainability.jpg",
    date: "2024-10-28",
    category: "Campus Life",
    slug: "new-sustainable-campus-initiative-launched",
    featured: false
  },
  {
    id: "5",
    title: "Record-Breaking Research Funding Secured",
    excerpt: "University receives ₦15 billion in research grants for projects in renewable energy, biotechnology, and digital innovation.",
    content: "The university has secured a record ₦15 billion in research funding from various national and international sources. The funding will support groundbreaking research projects in renewable energy technologies, biotechnology applications, and digital innovation solutions that address critical societal challenges.",
    image: "/images/news/research-funding.jpg",
    date: "2024-10-20",
    category: "Research",
    slug: "record-breaking-research-funding-secured",
    featured: false
  }
]

export const upcomingEvents: Event[] = [
  {
    id: "1",
    title: "International Technology Conference 2024",
    description: "Join leading experts from around the world for discussions on emerging technologies, innovation, and sustainable development.",
    date: "2024-12-15",
    time: "09:00 AM",
    location: "University Auditorium",
    category: "Conference",
    image: "/images/events/tech-conference.jpg",
    registration_required: true,
    slug: "international-technology-conference-2024"
  },
  {
    id: "2",
    title: "Open Day for Prospective Students",
    description: "Explore our campus, meet faculty members, and learn about our academic programs and admission requirements.",
    date: "2024-12-08",
    time: "10:00 AM",
    location: "Main Campus",
    category: "Admissions",
    image: "/images/events/open-day.jpg",
    registration_required: true,
    slug: "open-day-for-prospective-students"
  },
  {
    id: "3",
    title: "Alumni Homecoming Weekend",
    description: "Reconnect with classmates, network with fellow alumni, and celebrate the university's achievements and milestones.",
    date: "2024-12-01",
    time: "06:00 PM",
    location: "Alumni Center",
    category: "Alumni",
    image: "/images/events/homecoming.jpg",
    registration_required: true,
    slug: "alumni-homecoming-weekend"
  },
  {
    id: "4",
    title: "Research Symposium: AI in Agriculture",
    description: "Showcase of cutting-edge research in artificial intelligence applications for sustainable agriculture and food security.",
    date: "2024-11-30",
    time: "02:00 PM",
    location: "Research Center Auditorium",
    category: "Research",
    registration_required: false,
    slug: "research-symposium-ai-in-agriculture"
  }
]