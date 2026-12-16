const SectionHeading = ({ children, className = '' }) => {
  return (
    <h2 className={`text-[17px] sm:text-h2-lg text-black font-display font-bold ${className}`}>
      {children}
    </h2>
  )
}

export default SectionHeading
