import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Menu, X, Download, User, BookOpen } from 'lucide-react'
import { motion } from 'framer-motion'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-green-600" />
            <span className="text-xl font-bold text-gray-900">DibaTech eBooks</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 ml-12">
            <Link to="/" className="text-gray-700 hover:text-green-600 transition-colors">
              Home
            </Link>
            <Link to="/category/programming-languages" className="text-gray-700 hover:text-green-600 transition-colors">
              Programming
            </Link>
            <Link to="/category/web-development" className="text-gray-700 hover:text-green-600 transition-colors">
              Web Dev
            </Link>
            <Link to="/category/data-science" className="text-gray-700 hover:text-green-600 transition-colors">
              Data Science
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-green-600 transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-green-600 transition-colors">
              Contact
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search eBooks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </form>
          </div>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/downloads" className="p-2 text-gray-700 hover:text-green-600 transition-colors">
              <Download className="h-5 w-5" />
            </Link>
            <Link to="/profile" className="p-2 text-gray-700 hover:text-green-600 transition-colors">
              <User className="h-5 w-5" />
            </Link>
          </div>

          {/* Mobile menu button */}
                      <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-green-600 transition-colors"
            >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mb-4">
          <form onSubmit={handleSearch} className="w-full">
            <div className="relative">
                              <input
                  type="text"
                  placeholder="Search eBooks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </form>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200 py-4"
          >
            <nav className="flex flex-col space-y-4">
                              <Link
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-green-600 transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/category/programming-languages"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-green-600 transition-colors"
                >
                  Programming
                </Link>
                <Link
                  to="/category/web-development"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-green-600 transition-colors"
                >
                  Web Development
                </Link>
                <Link
                  to="/category/data-science"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-green-600 transition-colors"
                >
                  Data Science
                </Link>
                <Link
                  to="/about"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-green-600 transition-colors"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-green-600 transition-colors"
                >
                  Contact
                </Link>
              <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
                <Link
                  to="/downloads"
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 text-gray-700 hover:text-green-600 transition-colors"
                >
                  <Download className="h-5 w-5" />
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 text-gray-700 hover:text-green-600 transition-colors"
                >
                  <User className="h-5 w-5" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  )
}

export default Header 