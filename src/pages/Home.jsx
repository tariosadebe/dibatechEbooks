import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, TrendingUp, Users, BookOpen, Award } from 'lucide-react'
import { categories, getAllBooks } from '../data/categories'
import CategoryCard from '../components/CategoryCard'
import BookCard from '../components/BookCard'

const Home = () => {
  // Deduplicate books by ID
  const allBooksRaw = getAllBooks()
  const allBooks = Object.values(
    allBooksRaw.reduce((acc, book) => {
      acc[book.id] = book
      return acc
    }, {})
  )
  const featuredCategories = categories.slice(0, 6)

  const stats = [
    { icon: BookOpen, value: `${allBooks.length}`, label: 'eBooks Available' },
    { icon: Users, value: '150+', label: 'Happy Readers' },
    { icon: Star, value: '4.8', label: 'Average Rating' },
    { icon: TrendingUp, value: '100%', label: 'Free eBooks' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Master Technology with
                <span className="text-yellow-400 block">DibaTech eBooks</span>
              </h1>
              <p className="text-xl mb-8 text-green-100">
                Discover comprehensive FREE eBooks on programming, web development, data science, 
                and business technology. Learn from industry experts and advance your career.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/category/programming-languages"
                  className="btn-primary inline-flex items-center justify-center"
                >
                  Explore eBooks
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/about"
                  className="btn-secondary inline-flex items-center justify-center"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop"
                  alt="eBooks Collection"
                  className="rounded-lg shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2">
                  <Award className="h-8 w-8 text-yellow-500" />
                  <div>
                    <div className="font-bold text-gray-900">Best Rated</div>
                    <div className="text-sm text-gray-600">Technology eBooks</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our comprehensive collection of technology and business eBooks 
              organized by category for easy discovery.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCategories.map((category, index) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/category/programming-languages"
              className="btn-primary inline-flex items-center"
            >
              View All Categories
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              All eBooks Collection
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse our complete collection of FREE technology and business eBooks 
              across all categories. All eBooks are completely free to download.
            </p>
          </motion.div>

          <div className="flex flex-col divide-y divide-gray-200">
            {allBooks.map((book, index) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/search"
              className="btn-primary inline-flex items-center"
            >
              Browse All eBooks
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-xl mb-8 text-green-100 max-w-2xl mx-auto">
              Join thousands of developers and professionals who are advancing their 
              careers with FREE DibaTech eBooks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                              <Link
                  to="/category/programming-languages"
                  className="bg-white text-green-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                              <Link
                  to="/contact"
                  className="border-2 border-white text-white font-semibold py-3 px-6 rounded-lg hover:bg-white hover:text-green-600 transition-colors"
                >
                  Contact Us
                </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home 