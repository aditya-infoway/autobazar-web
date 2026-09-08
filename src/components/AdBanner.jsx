import { useState } from 'react'

const AdBanner = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 my-8">
      <div className="w-full rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
        <img 
          src="https://tpc.googlesyndication.com/simgad/13219877275230340517" 
          alt="Loan Offers Banner" 
          className="w-full h-auto block aspect-[32/5] sm:aspect-[16/2.5] md:aspect-[12/1.5]"
        />
      </div>
    </div>
  )
}

export default AdBanner