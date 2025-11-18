export interface University {
  name: string
  shortName: string
  tagline: string
  description: string
  location: string
  established: number
  website: string
  email: string
  phone: string
}

export interface Program {
  id: string
  name: string
  degree: 'Bachelor' | 'Master' | 'PhD' | 'Certificate'
  school: string
  duration: string
  description: string
  requirements: string[]
  career_prospects: string[]
  slug: string
}

export interface NewsItem {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  date: string
  category: string
  slug: string
  featured: boolean
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  category: string
  image?: string
  registration_required: boolean
  slug: string
}

export interface Faculty {
  id: string
  name: string
  title: string
  department: string
  school: string
  email: string
  phone?: string
  image: string
  bio: string
  specializations: string[]
  education: string[]
  publications?: string[]
}

export interface ContactForm {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  inquiry_type: 'general' | 'admissions' | 'research' | 'partnerships'
}

export interface School {
  id: string
  name: string
  description: string
  dean: string
  programs: Program[]
  faculty_count: number
  student_count: number
  image: string
  slug: string
}