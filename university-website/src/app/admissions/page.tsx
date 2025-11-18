import { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, FileText, Users, Award, CheckCircle, ArrowRight } from 'lucide-react'
import { universityData } from '@/data/university'
import { featuredPrograms } from '@/data/programs'

export const metadata: Metadata = {
  title: 'Admissions',
  description: `Apply to ${universityData.name}. Learn about our admission requirements, application process, and join our community of excellence.`,
}

const admissionSteps = [
  {
    step: 1,
    title: "Choose Your Program",
    description: "Browse our academic programs and select the one that aligns with your career goals.",
    icon: FileText
  },
  {
    step: 2,
    title: "Check Requirements",
    description: "Review the specific admission requirements for your chosen program.",
    icon: CheckCircle
  },
  {
    step: 3,
    title: "Submit Application",
    description: "Complete and submit your online application with all required documents.",
    icon: Users
  },
  {
    step: 4,
    title: "Take Entrance Exam",
    description: "Participate in our Post-UTME screening examination.",
    icon: Award
  }
]

const admissionRequirements = {
  undergraduate: [
    "Minimum of 5 O'Level credits including Mathematics and English Language",
    "JAMB UTME score of 200 and above (varies by program)",
    "Successful completion of Post-UTME screening",
    "Medical fitness certificate",
    "Birth certificate or age declaration",
    "Local Government Area certificate of origin"
  ],
  postgraduate: [
    "Bachelor's degree with minimum of Second Class Lower Division",
    "NYSC discharge certificate or exemption letter",
    "Two academic references",
    "Statement of purpose",
    "Research proposal (for PhD programs)",
    "Professional certifications (where applicable)"
  ]
}

const importantDates = [
  { event: "Application Opens", date: "January 15, 2025" },
  { event: "Application Deadline", date: "March 30, 2025" },
  { event: "Post-UTME Screening", date: "April 15-20, 2025" },
  { event: "Admission List Release", date: "May 15, 2025" },
  { event: "Registration Begins", date: "June 1, 2025" },
  { event: "Academic Session Starts", date: "September 1, 2025" }
]

export default function AdmissionsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-bg text-white section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Join Our Community of Excellence
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Begin your journey towards academic and professional success at {universityData.name}. 
              We offer world-class education in technology, engineering, and innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apply" className="btn-secondary inline-flex items-center">
                Apply Now <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/contact" className="btn-outline inline-flex items-center">
                Contact Admissions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="bg-white section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Application Process
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Follow these simple steps to apply for admission to our university.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionSteps.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.step} className="text-center">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Admission Requirements */}
      <section className="bg-gray-50 section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Admission Requirements
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Review the requirements for your desired level of study.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Undergraduate Requirements */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Users className="w-6 h-6 text-blue-600 mr-3" />
                Undergraduate Programs
              </h3>
              <ul className="space-y-3">
                {admissionRequirements.undergraduate.map((requirement, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{requirement}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link href="/admissions/undergraduate" className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center">
                  Learn More <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Postgraduate Requirements */}
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="w-6 h-6 text-blue-600 mr-3" />
                Postgraduate Programs
              </h3>
              <ul className="space-y-3">
                {admissionRequirements.postgraduate.map((requirement, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{requirement}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link href="/admissions/postgraduate" className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center">
                  Learn More <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="bg-white section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Important Dates
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Mark your calendar with these key admission dates for the 2025/2026 academic session.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {importantDates.map((item, index) => (
                <div key={index} className="card p-6 text-center">
                  <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">{item.event}</h3>
                  <p className="text-blue-600 font-medium">{item.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="bg-gray-50 section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Programs
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore some of our most sought-after academic programs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPrograms.map((program) => (
              <div key={program.id} className="card p-6">
                <h3 className="font-bold text-gray-900 mb-2">{program.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{program.degree} • {program.duration}</p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {program.description}
                </p>
                <Link 
                  href={`/academics/programs/${program.slug}`}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm inline-flex items-center"
                >
                  View Program <ArrowRight className="ml-1 w-4 h-4" />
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

      {/* Financial Aid */}
      <section className="bg-blue-900 text-white section-padding">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Financial Aid & Scholarships
            </h2>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto">
              We believe that financial constraints should not limit access to quality education. 
              Explore our various financial aid options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Merit Scholarships</h3>
              <p className="text-blue-100 leading-relaxed">
                Academic excellence scholarships for outstanding students with exceptional JAMB scores and O'Level results.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Need-Based Aid</h3>
              <p className="text-blue-100 leading-relaxed">
                Financial assistance for students from low-income families who demonstrate academic potential.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Work-Study Programs</h3>
              <p className="text-blue-100 leading-relaxed">
                Part-time employment opportunities on campus to help students finance their education.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link href="/admissions/financial-aid" className="btn-secondary">
              Learn About Financial Aid
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-orange-500 text-white section-padding">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Apply?
          </h2>
          <p className="text-lg mb-8 text-orange-100 max-w-2xl mx-auto">
            Take the first step towards your future. Start your application today and join our community of innovators and leaders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply" className="btn-primary">
              Start Application
            </Link>
            <Link href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-orange-500">
              Contact Admissions Office
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}