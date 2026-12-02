import React from 'react';
import Header from "./Header";

const Browse = () => {
  return (
    
    <div className="min-h-screen bg-linear-to-b from-[#45131a] via-[#1a0508] to-black text-white">
      {/* Header with bottom border */}
      <div className="relative z-10 border-b border-white/10 min-h-[80px]">
        <Header />
      </div>

      <h1 className="text-3xl md:text-4xl mx-35 my-4 font-bold">Browse</h1>

    </div>
  )
}

export default Browse;