import Link from 'next/link'
import { ArrowRight, Users, BookOpen, Award, Globe, ChevronRight } from 'lucide-react'
import { universityData, quickStats, achievements } from '@/data/university'
import { featuredPrograms } from '@/data/programs'
import { newsItems, upcomingEvents } from '@/data/news'

export default function Home() {
  const featuredNews = newsItems.filter(item => item.featured).slice(0, 3)
  const recentEvents = upcomingEvents.slice(0, 3)

  return (
    <>
      {/* Hero Section */}
      <section className="relative gradient-bg text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Welcome to {universityData.name}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
              {universityData.tagline}
            </p>
            <p className="text-lg mb-10 text-blue-50 max-w-3xl mx-auto leading-relaxed">
              Established in {universityData.established}, we are committed to excellence in technology education, 
              groundbreaking research, and innovation that transforms lives and communities across Nigeria and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apply" className="btn-secondary inline-flex items-center">
                Apply Now <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/about" className="btn-outline inline-flex items-center">
                Learn More <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white py-16">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
                {quickStats.students}
              </div>
              <div className="text-gray-600">Students</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
                {quickStats.faculty}
              </div>
              <div className="text-gray-600">Faculty</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
                {quickStats.programs}
              </div>
              <div className="text-gray-600">Programs</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
                {quickStats.research_centers}
              </div>
              <div className="text-gray-600">Research Centers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
                {quickStats.international_partnerships}
              </div>
              <div className="text-gray-600">Global Partners</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="bg-gray-50 section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Programs
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover our world-class academic programs designed to prepare you for success in the global marketplace.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPrograms.map((program) => (
              <div key={program.id} className="card p-6">
                <div className="flex items-center mb-4">
                  <BookOpen className="w-8 h-8 text-blue-600 mr-3" />
                  <div>
                    <div className="font-semibold text-gray-900">{program.name}</div>
                    <div className="text-sm text-gray-600">{program.degree} • {program.duration}</div>
                  </div>
                </div>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {program.description}
                </p>
                <div className="text-sm text-gray-500 mb-4">
                  {program.school}
                </div>
                <Link 
                  href={`/academics/programs/${program.slug}`}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm inline-flex items-center"
                >
                  Learn More <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/academics/programs" className="btn-primary">
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section className="bg-white section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Latest News */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Latest News</h2>
                <Link href="/news" className="text-blue-600 hover:text-blue-800 font-medium">
                  View All
                </Link>
              </div>
              <div className="space-y-6">
                {featuredNews.map((item) => (
                  <article key={item.id} className="flex space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-blue-600 font-medium mb-1">
                        {item.category}
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2 leading-tight">
                        <Link href={`/news/${item.slug}`} className="hover:text-blue-600">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.excerpt}
                      </p>
                      <div className="text-xs text-gray-500 mt-2">
                        {new Date(item.date).toLocaleDateString()}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Upcoming Events</h2>
                <Link href="/events" className="text-blue-600 hover:text-blue-800 font-medium">
                  View All
                </Link>
              </div>
              <div className="space-y-6">
                {recentEvents.map((event) => (
                  <article key={event.id} className="border-l-4 border-blue-600 pl-4">
                    <div className="text-sm text-blue-600 font-medium mb-1">
                      {event.category}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      <Link href={`/events/${event.slug}`} className="hover:text-blue-600">
                        {event.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 text-sm mb-2 leading-relaxed">
                      {event.description}
                    </p>
                    <div className="flex items-center text-xs text-gray-500 space-x-4">
                      <span>📅 {new Date(event.date).toLocaleDateString()}</span>
                      <span>🕒 {event.time}</span>
                      <span>📍 {event.location}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-blue-900 text-white section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Achievements
            </h2>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto">
              Recognized for excellence in education, research, and innovation across Africa and beyond.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-start space-x-3">
                <Award className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                <span className="text-blue-50">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-orange-500 text-white section-padding">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg mb-8 text-orange-100 max-w-2xl mx-auto">
            Join thousands of students who have chosen excellence. Apply today and become part of our legacy of innovation and success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply" className="btn-primary">
              Apply Now
            </Link>
            <Link href="/admissions" className="btn-outline border-white text-white hover:bg-white hover:text-orange-500">
              Learn About Admissions
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
