import { Link } from 'react-router-dom'

const ViewAllButton = ({ to, label = 'View All', className = '' }) => {
  return (
    <Link 
      to={to} 
      className={`rounded-full bg-gray-50 border border-gray-200 px-3 py-1.5 text-xs sm:text-sm font-bold text-primary-blue hover:bg-primary-blue hover:text-white transition-all duration-300 shadow-sm whitespace-nowrap ${className}`}
    >
      {label}
    </Link>
  )
}

export default ViewAllButton
