import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import { universityData } from '@/data/university'

const footerLinks = {
  academics: [
    { name: 'Schools & Departments', href: '/academics/schools' },
    { name: 'Programs', href: '/academics/programs' },
    { name: 'Faculty Directory', href: '/academics/faculty' },
    { name: 'Academic Calendar', href: '/academics/calendar' },
  ],
  admissions: [
    { name: 'Undergraduate', href: '/admissions/undergraduate' },
    { name: 'Postgraduate', href: '/admissions/postgraduate' },
    { name: 'International Students', href: '/admissions/international' },
    { name: 'Financial Aid', href: '/admissions/financial-aid' },
  ],
  campus: [
    { name: 'Student Life', href: '/student-life' },
    { name: 'Campus Facilities', href: '/campus/facilities' },
    { name: 'Housing', href: '/campus/housing' },
    { name: 'Safety & Security', href: '/campus/safety' },
  ],
  resources: [
    { name: 'Library', href: '/library' },
    { name: 'Research Centers', href: '/research/centers' },
    { name: 'Career Services', href: '/career-services' },
    { name: 'Alumni Network', href: '/alumni' },
  ]
}

const socialLinks = [
  { name: 'Facebook', href: '#', icon: Facebook },
  { name: 'Twitter', href: '#', icon: Twitter },
  { name: 'Instagram', href: '#', icon: Instagram },
  { name: 'LinkedIn', href: '#', icon: Linkedin },
  { name: 'YouTube', href: '#', icon: Youtube },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* University Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                {universityData.shortName}
              </div>
              <div>
                <div className="font-bold text-lg">
                  {universityData.name}
                </div>
                <div className="text-sm text-gray-400">
                  {universityData.tagline}
                </div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              {universityData.description}
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span className="text-sm">{universityData.location}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span className="text-sm">{universityData.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-sm">{universityData.email}</span>
              </div>
            </div>
          </div>

          {/* Academics */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Academics</h3>
            <ul className="space-y-2">
              {footerLinks.academics.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Admissions</h3>
            <ul className="space-y-2">
              {footerLinks.admissions.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Life */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Campus Life</h3>
            <ul className="space-y-2">
              {footerLinks.campus.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media & Newsletter */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <span className="text-sm font-medium">Follow Us:</span>
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-gray-400 hover:text-white transition-colors"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                )
              })}
            </div>
            
            {/* Newsletter Signup */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium">Stay Updated:</span>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-sm focus:outline-none focus:border-blue-500"
                />
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-r-lg text-sm font-medium transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <div className="mb-4 md:mb-0">
              <p>
                © {new Date().getFullYear()} {universityData.name}. All rights reserved.
              </p>
            </div>
            <div className="flex items-center space-x-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/accessibility" className="hover:text-white transition-colors">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}