import { useState, useEffect, useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search as SearchIcon, Filter, SortAsc, Grid, List, X, Clock, TrendingUp } from 'lucide-react'
import { getAllBooks, categories } from '../data/categories'
import BookCard from '../components/BookCard'

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const [filteredBooks, setFilteredBooks] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')
  const [selectedLevel, setSelectedLevel] = useState(searchParams.get('level') || 'all')
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance')
  const [showFilters, setShowFilters] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1)
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem('dibatech-recent-searches')
    return saved ? JSON.parse(saved) : []
  })

  const allBooks = getAllBooks()

  useEffect(() => {
    let results = allBooks

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      results = results.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.description.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.language.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query)
      )
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      results = results.filter(book => book.categoryId === selectedCategory)
    }

    // Filter by level
    if (selectedLevel !== 'all') {
      results = results.filter(book => 
        book.level.toLowerCase().includes(selectedLevel.toLowerCase())
      )
    }

    // Sort results
    switch (sortBy) {
      case 'price-low':
        results.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        results.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        results.sort((a, b) => b.rating - a.rating)
        break
      case 'title':
        results.sort((a, b) => a.title.localeCompare(b.title))
        break
      default:
        // Relevance - keep original order
        break
    }

    setFilteredBooks(results)
  }, [searchQuery, selectedCategory, selectedLevel, sortBy, allBooks])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Save to recent searches
      const newRecentSearches = [
        searchQuery.trim(),
        ...recentSearches.filter(s => s !== searchQuery.trim())
      ].slice(0, 5) // Keep only 5 recent searches
      
      setRecentSearches(newRecentSearches)
      localStorage.setItem('dibatech-recent-searches', JSON.stringify(newRecentSearches))
      
      setSearchParams({ q: searchQuery.trim() })
    }
  }

  const clearFilters = () => {
    setSelectedCategory('all')
    setSelectedLevel('all')
    setSortBy('relevance')
    setSearchQuery('')
    setSearchParams({})
  }

  const updateSearchParams = useCallback(() => {
    const params = {}
    if (searchQuery.trim()) params.q = searchQuery.trim()
    if (selectedCategory !== 'all') params.category = selectedCategory
    if (selectedLevel !== 'all') params.level = selectedLevel
    if (sortBy !== 'relevance') params.sort = sortBy
    setSearchParams(params)
  }, [searchQuery, selectedCategory, selectedLevel, sortBy, setSearchParams])

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      updateSearchParams()
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [searchQuery, selectedCategory, selectedLevel, sortBy, updateSearchParams])

  const levels = ['Beginner', 'Intermediate', 'Advanced']

  // Generate search suggestions
  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return []
    
    const query = searchQuery.toLowerCase().trim()
    const suggestions = new Set()
    
    // Add book titles that match
    allBooks.forEach(book => {
      if (book.title.toLowerCase().includes(query)) {
        suggestions.add(book.title)
      }
    })
    
    // Add languages that match
    allBooks.forEach(book => {
      if (book.language.toLowerCase().includes(query)) {
        suggestions.add(book.language)
      }
    })
    
    // Add categories that match
    categories.forEach(category => {
      if (category.name.toLowerCase().includes(query)) {
        suggestions.add(category.name)
      }
    })
    
    // Add common search terms
    const commonTerms = ['JavaScript', 'Python', 'React', 'Node.js', 'Vue.js', 'Angular', 'Mobile', 'Web', 'Data Science', 'AI', 'Machine Learning', 'Cloud', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'Security', 'Blockchain', 'Ethereum', 'Database', 'MySQL', 'MongoDB', 'DevOps', 'Linux', 'Git']
    
    commonTerms.forEach(term => {
      if (term.toLowerCase().includes(query)) {
        suggestions.add(term)
      }
    })
    
    return Array.from(suggestions).slice(0, 8) // Limit to 8 suggestions
  }, [searchQuery, allBooks, categories])

  // Handle keyboard navigation for suggestions
  const handleKeyDown = (e) => {
    if (!showSuggestions || searchSuggestions.length === 0) return
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedSuggestionIndex(prev => 
          prev < searchSuggestions.length - 1 ? prev + 1 : prev
        )
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedSuggestionIndex(prev => prev > 0 ? prev - 1 : -1)
        break
      case 'Enter':
        e.preventDefault()
        if (selectedSuggestionIndex >= 0) {
          setSearchQuery(searchSuggestions[selectedSuggestionIndex])
          setShowSuggestions(false)
          setSelectedSuggestionIndex(-1)
        }
        break
      case 'Escape':
        setShowSuggestions(false)
        setSelectedSuggestionIndex(-1)
        break
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Search eBooks</h1>
          
          {/* Search Form */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="relative max-w-2xl">
              <input
                type="text"
                placeholder="Search by title, author, description, language, or category..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setShowSuggestions(true)
                  setSelectedSuggestionIndex(-1)
                }}
                onKeyDown={handleKeyDown}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <SearchIcon className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <button
                type="submit"
                className="absolute right-2 top-2 btn-primary py-1 px-4"
              >
                Search
              </button>
              
              {/* Search Suggestions Dropdown */}
              {showSuggestions && (searchSuggestions.length > 0 || recentSearches.length > 0) && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto"
                >
                  {/* Recent Searches */}
                  {recentSearches.length > 0 && !searchQuery.trim() && (
                    <div className="border-b border-gray-100">
                      <div className="px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
                        Recent Searches
                      </div>
                      {recentSearches.map((search, index) => (
                        <button
                          key={search}
                          type="button"
                          onClick={() => {
                            setSearchQuery(search)
                            setShowSuggestions(false)
                            setSelectedSuggestionIndex(-1)
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center space-x-3 text-gray-700"
                        >
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className="flex-1">{search}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  
                  {/* Search Suggestions */}
                  {searchSuggestions.length > 0 && (
                    <div>
                      {recentSearches.length > 0 && !searchQuery.trim() && (
                        <div className="px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
                          Suggestions
                        </div>
                      )}
                      {searchSuggestions.map((suggestion, index) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => {
                            setSearchQuery(suggestion)
                            setShowSuggestions(false)
                            setSelectedSuggestionIndex(-1)
                          }}
                          onMouseEnter={() => setSelectedSuggestionIndex(index)}
                          className={`w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center space-x-3 ${
                            index === selectedSuggestionIndex ? 'bg-primary-50 text-primary-700' : 'text-gray-700'
                          }`}
                        >
                          <SearchIcon className="h-4 w-4 text-gray-400" />
                          <span className="flex-1">{suggestion}</span>
                          {index === selectedSuggestionIndex && (
                            <span className="text-xs text-primary-600">Press Enter</span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </form>

          {/* Quick Stats */}
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              {filteredBooks.length} results found
              {searchQuery.trim() && ` for "${searchQuery.trim()}"`}
            </p>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <Filter className="h-5 w-5" />
              <span>Filters</span>
            </button>
          </div>

          {/* Search Tips and Popular Searches */}
          {!searchQuery.trim() && (
            <div className="mt-4 space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Search Tips:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Try searching by programming language: "JavaScript", "Python", "React"</li>
                  <li>• Search by category: "Web Development", "Mobile Development"</li>
                  <li>• Search by skill level: "Beginner", "Advanced"</li>
                  <li>• Search by author: "DibaTech Team"</li>
                </ul>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Popular Searches
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['JavaScript', 'Python', 'React', 'Web Development', 'Mobile Development', 'Data Science', 'Cloud Computing', 'Cybersecurity'].map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        setSearchQuery(term)
                        setShowSuggestions(false)
                      }}
                      className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:bg-primary-50 hover:border-primary-200 hover:text-primary-700 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`bg-white rounded-lg shadow-sm p-6 ${showFilters ? 'block' : 'hidden lg:block'}`}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Clear All
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Category</h4>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full input-field"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Level Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Level</h4>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full input-field"
                >
                  <option value="all">All Levels</option>
                  {levels.map(level => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Options */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Sort By</h4>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full input-field"
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating</option>
                  <option value="title">Title A-Z</option>
                </select>
              </div>

              {/* Active Filters */}
              {(selectedCategory !== 'all' || selectedLevel !== 'all') && (
                <div className="border-t pt-4">
                  <h4 className="font-medium text-gray-900 mb-3">Active Filters</h4>
                  <div className="space-y-2">
                    {selectedCategory !== 'all' && (
                      <div className="flex items-center justify-between bg-primary-50 px-3 py-2 rounded">
                        <span className="text-sm text-primary-800">
                          Category: {categories.find(c => c.id === selectedCategory)?.name}
                        </span>
                        <button
                          onClick={() => setSelectedCategory('all')}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                    {selectedLevel !== 'all' && (
                      <div className="flex items-center justify-between bg-primary-50 px-3 py-2 rounded">
                        <span className="text-sm text-primary-800">
                          Level: {selectedLevel}
                        </span>
                        <button
                          onClick={() => setSelectedLevel('all')}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {filteredBooks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12"
              >
                <div className="text-gray-400 mb-4">
                  <SearchIcon className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {searchQuery.trim() ? `No results found for "${searchQuery.trim()}"` : 'No results found'}
                </h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your search terms or filters to find what you're looking for.
                </p>
                <div className="space-y-3">
                  <button
                    onClick={clearFilters}
                    className="btn-primary"
                  >
                    Clear All Filters
                  </button>
                  {searchQuery.trim() && (
                    <div className="text-sm text-gray-500">
                      <p>Suggestions:</p>
                      <ul className="mt-2 space-y-1">
                        <li>• Check your spelling</li>
                        <li>• Try more general keywords</li>
                        <li>• Remove some filters</li>
                        <li>• Try searching by category or language</li>
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col divide-y divide-gray-200">
                {filteredBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Search 