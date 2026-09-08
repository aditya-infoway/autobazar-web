const SectionHeading = ({ children, className = '' }) => {
  return (
    <h2 className={`text-h2 sm:text-h2-lg text-primary-blue font-display font-bold ${className}`}>
      {children}
    </h2>
  )
}

export default SectionHeading
