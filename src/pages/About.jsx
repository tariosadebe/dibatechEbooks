import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BookOpen, Users, Award, Target, CheckCircle, ArrowRight } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: BookOpen, value: '13', label: 'eBooks Available' },
    { icon: Users, value: '150+', label: 'Happy Readers' },
    { icon: Award, value: '4.8', label: 'Average Rating' },
    { icon: Target, value: '100%', label: 'Free eBooks' }
  ]

  const values = [
    {
      icon: CheckCircle,
      title: 'Quality Content',
      description: 'All our eBooks are carefully curated and written by industry experts with years of experience.'
    },
    {
      icon: CheckCircle,
      title: 'Practical Learning',
      description: 'Focus on real-world applications and hands-on projects that prepare you for the job market.'
    },
    {
      icon: CheckCircle,
      title: 'Up-to-Date',
      description: 'Regular updates ensure our content reflects the latest industry trends and technologies.'
    },
    {
      icon: CheckCircle,
      title: 'Expert Support',
      description: 'Access to our community of learners and direct support from our technical team.'
    }
  ]

  return (
    <div className="min-h-screen bg-white flex justify-center items-start py-8">
      <div className="w-full max-w-3xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-10 border-b pb-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-3 text-gray-900">About DibaTech eBooks</h1>
            <p className="text-lg text-gray-700 max-w-xl mx-auto mb-4">
              Empowering developers and technology professionals with comprehensive, high-quality eBooks that accelerate learning and career growth.
            </p>
          </div>
        </section>
        {/* About DibaTech */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Who We Are</h2>
          <p className="text-base text-gray-700 mb-4">
            DibaTech is a comprehensive tech company empowering individuals, startups, and enterprises through training, digital solutions, and tech consulting. From hands-on programming education to global enterprise software, we help our clients build their future with technology.
          </p>
          <ul className="list-disc pl-5 text-sm text-gray-700 mb-4">
            <li>500+ students trained across Nigeria</li>
            <li>Custom software for 100+ enterprises</li>
            <li>Global enterprise solutions & consulting</li>
            <li>50+ professional staff</li>
            <li>20+ global partners</li>
          </ul>
          <p className="text-base text-gray-700">
            Whether you're starting your tech journey, launching a business, or scaling globally, DibaTech has tailored programs and solutions to meet your needs. We blend intensive training, modern development practices, and enterprise expertise to support your growth in the digital world.
          </p>
        </section>
        {/* Our Story */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Our Story</h2>
          <p className="text-base text-gray-700 mb-4">
            Founded on 20th July 2024, DibaTech began as a vision to help a friend and has grown into a comprehensive tech company. In a short time, we have trained more than 115 students, partnered with over 15 organizations, and delivered custom software and enterprise solutions to clients across Nigeria and internationally. Our unwavering focus on quality, mentorship, and real-world impact has made us a trusted partner for individuals and businesses seeking to thrive in the digital age.
          </p>
          <p className="text-base text-gray-700 mb-4">
            Our operations span multiple regions, and our team of 30+ professionals brings together expertise in software engineering, business strategy, design, and cloud solutions. DibaTech's story is one of resilience, growth, and a relentless pursuit of innovation.
          </p>
        </section>
        {/* Our Core Values */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg border p-4 text-center">
              <h3 className="text-base font-semibold text-green-700 mb-2">Quality Content</h3>
              <p className="text-gray-700 text-sm">All our eBooks and solutions are carefully curated and delivered by industry experts with years of experience.</p>
            </div>
            <div className="bg-gray-50 rounded-lg border p-4 text-center">
              <h3 className="text-base font-semibold text-green-700 mb-2">Practical Learning</h3>
              <p className="text-gray-700 text-sm">We focus on real-world applications and hands-on projects that prepare you for the job market and business success.</p>
            </div>
            <div className="bg-gray-50 rounded-lg border p-4 text-center">
              <h3 className="text-base font-semibold text-green-700 mb-2">Up-to-Date</h3>
              <p className="text-gray-700 text-sm">Our content and solutions are regularly updated to reflect the latest industry trends and technologies.</p>
            </div>
            <div className="bg-gray-50 rounded-lg border p-4 text-center">
              <h3 className="text-base font-semibold text-green-700 mb-2">Expert Support</h3>
              <p className="text-gray-700 text-sm">Access to our community of learners and direct support from our technical and business team.</p>
            </div>
          </div>
        </section>
  {/* About DibaTech Brand - Removed for cleaner layout */}
  {/* History - Removed for cleaner layout */}
  {/* Stats Section - Removed for cleaner layout */}

  {/* Values Section - Removed for cleaner layout */}

  {/* CTA Section - Removed for cleaner layout */}

  {/* External Link Section - Removed for cleaner layout */}
  {/* Decorative bottom edge removed for cleaner layout */}
      </div>
    </div>
  )
}

export default About 