import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, BookOpen, Clock, Star, Eye, Trash2 } from 'lucide-react'
import { getAllBooks } from '../data/categories'

const Downloads = () => {
  const [activeTab, setActiveTab] = useState('downloaded')
  const allBooks = getAllBooks()
  
  // Mock downloaded books data (in a real app, this would come from localStorage or backend)
  const [downloadedBooks, setDownloadedBooks] = useState(() => {
    const saved = localStorage.getItem('dibatech-downloaded-books')
    return saved ? JSON.parse(saved) : []
  })

  const [readingProgress, setReadingProgress] = useState(() => {
    const saved = localStorage.getItem('dibatech-reading-progress')
    return saved ? JSON.parse(saved) : {}
  })

  const handleDownload = (book) => {
    const newDownloads = [...downloadedBooks, { ...book, downloadedAt: new Date().toISOString() }]
    setDownloadedBooks(newDownloads)
    localStorage.setItem('dibatech-downloaded-books', JSON.stringify(newDownloads))
  }

  const handleRemoveDownload = (bookId) => {
    const newDownloads = downloadedBooks.filter(book => book.id !== bookId)
    setDownloadedBooks(newDownloads)
    localStorage.setItem('dibatech-downloaded-books', JSON.stringify(newDownloads))
  }

  const updateReadingProgress = (bookId, progress) => {
    const newProgress = { ...readingProgress, [bookId]: progress }
    setReadingProgress(newProgress)
    localStorage.setItem('dibatech-reading-progress', JSON.stringify(newProgress))
  }

  const getRecommendedBooks = () => {
    return allBooks.filter(book => 
      !downloadedBooks.some(downloaded => downloaded.id === book.id)
    ).slice(0, 6)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Library</h1>
          <p className="text-gray-600">Manage your downloaded eBooks and track your reading progress</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-lg p-6 shadow-sm"
          >
            <div className="flex items-center">
              <Download className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{downloadedBooks.length}</p>
                <p className="text-gray-600">Downloaded</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-lg p-6 shadow-sm"
          >
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">
                  {Object.keys(readingProgress).length}
                </p>
                <p className="text-gray-600">In Progress</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-lg p-6 shadow-sm"
          >
            <div className="flex items-center">
              <Eye className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">
                  {Object.values(readingProgress).filter(p => p >= 100).length}
                </p>
                <p className="text-gray-600">Completed</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-lg p-6 shadow-sm"
          >
            <div className="flex items-center">
              <Star className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(Object.values(readingProgress).reduce((a, b) => a + b, 0) / Math.max(Object.keys(readingProgress).length, 1))}%
                </p>
                <p className="text-gray-600">Avg Progress</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('downloaded')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'downloaded'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Downloaded Books
              </button>
              <button
                onClick={() => setActiveTab('recommended')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'recommended'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Recommended
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'downloaded' ? (
              <div>
                {downloadedBooks.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                  >
                    <Download className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No downloaded books yet</h3>
                    <p className="text-gray-600 mb-6">
                      Start downloading eBooks to see them here and track your reading progress.
                    </p>
                    <button
                      onClick={() => setActiveTab('recommended')}
                      className="btn-primary"
                    >
                      Browse eBooks
                    </button>
                  </motion.div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {downloadedBooks.map((book, index) => (
                      <motion.div
                        key={book.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="bg-gray-50 rounded-lg p-6"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <img
                            src={book.cover}
                            alt={book.title}
                            className="w-16 h-20 object-cover rounded"
                          />
                          <button
                            onClick={() => handleRemoveDownload(book.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        
                        <h3 className="font-semibold text-gray-900 mb-2">{book.title}</h3>
                        <p className="text-sm text-gray-600 mb-3">{book.author}</p>
                        
                        {/* Reading Progress */}
                        <div className="mb-4">
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Progress</span>
                            <span>{readingProgress[book.id] || 0}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-green-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${readingProgress[book.id] || 0}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <button
                            onClick={() => updateReadingProgress(book.id, Math.min((readingProgress[book.id] || 0) + 25, 100))}
                            className="flex-1 bg-green-600 text-white text-sm py-2 px-3 rounded hover:bg-green-700 transition-colors"
                          >
                            Read
                          </button>
                          <button
                            onClick={() => updateReadingProgress(book.id, 100)}
                            className="flex-1 bg-blue-600 text-white text-sm py-2 px-3 rounded hover:bg-blue-700 transition-colors"
                          >
                            Complete
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended for You</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {getRecommendedBooks().map((book, index) => (
                    <motion.div
                      key={book.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="bg-gray-50 rounded-lg p-6"
                    >
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-48 object-cover rounded mb-4"
                      />
                      <h3 className="font-semibold text-gray-900 mb-2">{book.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{book.author}</p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-500 mr-1" />
                          <span className="text-sm text-gray-600">{book.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500">{book.pages} pages</span>
                      </div>
                      <button
                        onClick={() => handleDownload(book)}
                        className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition-colors"
                      >
                        Download
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Downloads 