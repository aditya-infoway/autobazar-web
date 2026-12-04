const SectionHeading = ({ children, className = '' }) => {
  return (
    <h2 className={`text-h2 sm:text-h2-lg text-black font-display font-bold ${className}`}>
      {children}
    </h2>
  )
}

export default SectionHeading
