import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Filter, SortAsc, Grid, List } from 'lucide-react'
import { getCategoryById, categories } from '../data/categories'
import BookCard from '../components/BookCard'

const Category = () => {
  const { categoryId } = useParams()
  const category = getCategoryById(categoryId)

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <p className="text-gray-600 mb-6">The category you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary">
            Go Back Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center space-x-4 mb-6">
            <Link
              to="/"
              className="text-primary-600 hover:text-primary-700 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center text-2xl`}>
              {category.icon}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{category.name}</h1>
              <p className="text-gray-600">{category.description}</p>
            </div>
          </div>

          {/* Breadcrumb */}
          <nav className="flex space-x-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary-600">Home</Link>
            <span>/</span>
            <span className="text-gray-900">{category.name}</span>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Sort */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors">
                <Filter className="h-5 w-5" />
                <span>Filter</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors">
                <SortAsc className="h-5 w-5" />
                <span>Sort</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                {category.books.length} eBooks
              </span>
              <div className="flex border border-gray-300 rounded-lg">
                <button className="p-2 text-primary-600 bg-primary-50 border-r border-gray-300">
                  <Grid className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-primary-600">
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Books List - Lined Up Format */}
        <div className="flex flex-col divide-y divide-gray-200">
          {category.books.map((book, index) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        {/* Related Categories */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories
              .filter(cat => cat.id !== categoryId)
              .slice(0, 3)
              .map((relatedCategory) => (
                <motion.div
                  key={relatedCategory.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
                >
                  <Link to={`/category/${relatedCategory.id}`}>
                    <div className={`w-12 h-12 ${relatedCategory.color} rounded-lg flex items-center justify-center text-xl mb-4`}>
                      {relatedCategory.icon}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {relatedCategory.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {relatedCategory.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-primary-600 font-medium">
                        {relatedCategory.books.length} eBooks
                      </span>
                      <span className="text-primary-600">→</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Category 