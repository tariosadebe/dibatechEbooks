import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Star, ShoppingCart, Heart, Share2, Download, Eye, Clock, User, BookOpen } from 'lucide-react'
import { getBookById, getAllBooks } from '../data/categories'
import BookCard from '../components/BookCard'

const BookDetail = () => {
  const { bookId } = useParams()
  const book = getBookById(bookId)

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Book Not Found</h1>
          <p className="text-gray-600 mb-6">The book you're looking for doesn't exist.</p>
          <Link to="/" className="btn-primary">
            Go Back Home
          </Link>
        </div>
      </div>
    )
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
      )
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="h-5 w-5 fill-yellow-400 text-yellow-400" />
      )
    }

    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-5 w-5 text-gray-300" />
      )
    }

    return stars
  }

  const relatedBooks = getAllBooks()
    .filter(b => b.id !== bookId && b.categoryId === book.categoryId)
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to={`/category/${book.categoryId}`}
            className="inline-flex items-center text-primary-600 hover:text-primary-700 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to {book.category}
          </Link>
        </div>
      </div>

      {/* Book Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Book Cover */}
          <div className="lg:col-span-1 flex items-start justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="sticky top-8"
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-96 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      {renderStars(book.rating)}
                      <span className="text-sm text-gray-600 ml-2">({book.rating})</span>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                        <Heart className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                        <Share2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center">
                      <Download className="h-5 w-5 mr-2" />
                      Download FREE
                    </button>
                    <button className="w-full btn-secondary flex items-center justify-center">
                      <Eye className="h-5 w-5 mr-2" />
                      Preview Sample
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Book Information - Amazon Style */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-white rounded-lg shadow-sm p-8">
                <div className="mb-6">
                  <span className="inline-block bg-primary-100 text-primary-800 text-sm font-medium px-3 py-1 rounded-full mb-4">
                    {book.language}
                  </span>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{book.title}</h1>
                  {book.subtitle && (
                    <div className="text-lg font-semibold text-gray-800 mb-4 whitespace-pre-line">{book.subtitle}</div>
                  )}
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <span className="text-base text-gray-700">by <span className="font-medium text-gray-900">{book.author}</span></span>
                    <span className="flex items-center gap-1 text-yellow-600">{renderStars(book.rating)}<span className="ml-1 text-gray-600">({book.rating})</span></span>
                    <span className="text-sm text-gray-500">{book.pages} pages</span>
                    <span className="text-xs text-gray-500">{book.level}</span>
                  </div>
                  <div className="text-base text-gray-800 whitespace-pre-line mb-6">
                    {book.description}
                  </div>
                </div>
                {/* Book Stats and other sections can go here, below the main info */}
                {/* Book Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                  <div className="text-center">
                    <User className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-600">Author</div>
                    <div className="font-semibold text-gray-900">{book.author}</div>
                  </div>
                  <div className="text-center">
                    <BookOpen className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-600">Pages</div>
                    <div className="font-semibold text-gray-900">{book.pages}</div>
                  </div>
                  <div className="text-center">
                    <Clock className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-600">Level</div>
                    <div className="font-semibold text-gray-900">{book.level}</div>
                  </div>
                  <div className="text-center">
                    <Eye className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                    <div className="text-sm text-gray-600">Format</div>
                    <div className="font-semibold text-gray-900">PDF</div>
                  </div>
                </div>

                {/* What You'll Learn */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">What You'll Learn</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                      <span className="text-gray-700">Comprehensive coverage of {book.language} fundamentals</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                      <span className="text-gray-700">Real-world projects and practical examples</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                      <span className="text-gray-700">Best practices and industry standards</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                      <span className="text-gray-700">Advanced concepts and optimization techniques</span>
                    </div>
                  </div>
                </div>

                {/* Table of Contents */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h3>
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((chapter) => (
                      <div key={chapter} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-900">Chapter {chapter}</span>
                        <span className="text-sm text-gray-600">Pages {chapter * 50}-{(chapter + 1) * 50}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Requirements */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">Basic computer knowledge</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">No prior programming experience required</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">Computer with internet connection</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Books</h2>
            <div className="flex flex-col divide-y divide-gray-200">
              {relatedBooks.map((relatedBook) => (
                <BookCard key={relatedBook.id} book={relatedBook} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BookDetail 