// Subsection heading
const SubHeading = ({ children, className = '' }) => {
  return (
    <h3 className={`text-h3-lg md:text-xl text-primary-blue font-display font-bold ${className}`}>
      {children}
    </h3>
  )
}

export default SubHeading
