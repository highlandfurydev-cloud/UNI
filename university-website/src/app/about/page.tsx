import { Metadata } from 'next'
import { universityData, achievements } from '@/data/university'
import { schools } from '@/data/programs'
import { Users, Award, Globe, BookOpen, Target, Eye } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${universityData.name}, our history, mission, vision, and commitment to excellence in technology education.`,
}

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-bg text-white section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About {universityData.name}
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              {universityData.description}
            </p>
          </div>
        </div>
      </section>

      {/* History & Overview */}
      <section className="bg-white section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Established in {universityData.established}, {universityData.name} has grown from a small 
                  technical institution to become one of Nigeria's premier universities of technology. 
                  Our journey began with a vision to bridge the gap between theoretical knowledge and 
                  practical application in technology education.
                </p>
                <p>
                  Over the decades, we have consistently evolved to meet the changing demands of the 
                  global economy, introducing cutting-edge programs in emerging fields while maintaining 
                  our commitment to excellence in traditional engineering and technology disciplines.
                </p>
                <p>
                  Today, we stand as a beacon of innovation in African higher education, with a strong 
                  reputation for producing graduates who are not just job-ready, but job-creators and 
                  industry leaders who drive technological advancement across the continent and beyond.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Established</div>
                    <div className="text-gray-600">{universityData.established}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Student Population</div>
                    <div className="text-gray-600">25,000+ Students</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Location</div>
                    <div className="text-gray-600">{universityData.location}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-gray-50 section-padding">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide world-class technology education, conduct cutting-edge research, and foster 
                innovation that addresses global challenges while contributing to sustainable development 
                in Nigeria and Africa.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading university of technology in Africa, recognized globally for excellence 
                in education, research, and innovation, producing graduates who are catalysts for 
                technological advancement and societal transformation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
              <div className="text-gray-600 leading-relaxed">
                <ul className="space-y-2">
                  <li>• Excellence in all endeavors</li>
                  <li>• Innovation and creativity</li>
                  <li>• Integrity and ethical conduct</li>
                  <li>• Inclusivity and diversity</li>
                  <li>• Sustainability and responsibility</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schools Overview */}
      <section className="bg-white section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Schools
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our academic excellence is delivered through six specialized schools, each offering 
              world-class programs and research opportunities.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {schools.map((school) => (
              <div key={school.id} className="card p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {school.name}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {school.description}
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div>Dean: {school.dean}</div>
                  <div>Faculty: {school.faculty_count}+ members</div>
                  <div>Students: {school.student_count.toLocaleString()}+</div>
                </div>
              </div>
            ))}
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
              Recognition of our commitment to excellence in education, research, and innovation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-start space-x-3">
                <Award className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                <span className="text-blue-50">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership CTA */}
      <section className="bg-gray-50 section-padding">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Meet Our Leadership
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Our university is guided by visionary leaders committed to academic excellence 
            and institutional growth.
          </p>
          <a href="/about/leadership" className="btn-primary">
            View Leadership Team
          </a>
        </div>
      </section>
    </>
  )
}