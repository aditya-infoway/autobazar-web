// Page heading - largest
const PageHeading = ({ children, className = '' }) => {
  return (
    <h1 className={`text-h1-lg md:text-4xl lg:text-5xl text-primary-blue font-display font-bold ${className}`}>
      {children}
    </h1>
  )
}

export default PageHeading
