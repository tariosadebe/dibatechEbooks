import { Link } from 'react-router-dom'

const CategoryCard = ({ category }) => {
  return (
    <div className="border rounded-lg shadow-sm bg-white hover:shadow-md transition-shadow duration-200 cursor-pointer">
      <Link to={`/category/${category.id}`} className="block h-full">
        <div className="p-6 flex flex-col h-full">
          <div className={`w-14 h-14 ${category.color} rounded flex items-center justify-center text-2xl mb-4 border border-gray-200`}>
            {category.icon}
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {category.name}
          </h3>
          <p className="text-gray-700 mb-4 text-sm">
            {category.description}
          </p>
          <div className="mt-auto pt-2 flex items-center justify-between border-t border-gray-100">
            <span className="text-xs text-gray-600 font-medium">
              {category.books.length} eBooks
            </span>
            <span className="text-primary-600 text-base font-bold">→</span>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default CategoryCard 