import { Link } from 'react-router-dom'
import { Star, Eye } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

const BookCard = ({ book }) => {
  // Description component for clean mobile layout and Read More toggle
  function Description({ text }) {
    const [expanded, setExpanded] = useState(false);
    const maxChars = 350;
    const paragraphs = text.split(/\n+/).filter(Boolean);
    const shortText = text.length > maxChars ? text.slice(0, maxChars) + "..." : text;
    return (
      <div className="text-gray-700 text-sm md:text-base leading-relaxed md:leading-normal mb-3 md:mb-4 max-w-full">
        {expanded
          ? paragraphs.map((p, i) => (
              <p key={i} className="mb-2 last:mb-0">{p}</p>
            ))
          : <p className="mb-2 last:mb-0">{shortText}</p>
        }
        {text.length > maxChars && (
          <button
            className="text-green-700 font-semibold text-xs mt-1 focus:outline-none"
            onClick={() => setExpanded((e) => !e)}
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </div>
    );
  }
  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400 inline" />
      )
    }
    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="h-4 w-4 fill-yellow-400 text-yellow-400 inline" />
      )
    }
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300 inline" />
      )
    }
    return stars
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col md:flex-row md:items-center w-full py-12 border-b border-gray-200 last:border-b-0 bg-transparent hover:bg-gray-50 transition-colors group"
    >
      {/* Details & Description */}
      <div className="md:flex-1 md:pr-12 min-w-0 w-full">
        <Link to={`/book/${book.id}`}>
          <h3 className="font-semibold text-2xl text-gray-900 mb-1 group-hover:text-green-700 transition-colors">
            {book.title}
          </h3>
        </Link>
        {book.subtitle && (
          <div className="text-lg font-semibold text-gray-800 mb-2 whitespace-pre-line">{book.subtitle}</div>
        )}
        <div className="flex flex-wrap items-center text-base text-gray-600 mb-2 gap-x-6 gap-y-1">
          <span>by <span className="font-medium text-gray-800">{book.author}</span></span>
          <span className="flex items-center gap-1">{renderStars(book.rating)}<span className="ml-1">({book.rating})</span></span>
          <span className="bg-primary-50 text-primary-700 px-2 py-0.5 rounded text-xs font-medium">{book.language}</span>
          <span>{book.pages} pages</span>
          <span className="text-xs text-gray-500">{book.level}</span>
        </div>
        {/* Responsive, clean description with paragraph spacing and Read More toggle */}
        <Description text={book.description} />
        <div className="flex items-center gap-4 mt-2">
          <Link
            to={`/book/${book.id}`}
            className="inline-flex items-center text-green-700 font-semibold hover:underline text-base"
          >
            <Eye className="h-5 w-5 mr-1" /> View Details
          </Link>
          <span className="bg-green-600 text-white text-sm font-bold px-3 py-1 rounded">FREE</span>
        </div>
      </div>
      {/* Book cover image stacks below on mobile, beside on desktop */}
      <div className="md:flex-shrink-0 flex flex-col items-center justify-center w-full md:w-auto mt-8 md:mt-0">
        <img
          src={book.cover}
          alt={book.title}
          className="w-56 h-80 object-cover rounded shadow-md border border-gray-200 mx-auto"
        />
      </div>
    </motion.div>
  )
}

export default BookCard 