import React from 'react';
import { MdChevronRight } from 'react-icons/md';

const categories = [
  'All', 'Music', 'Mixes', 'Film criticisms', 'Gaming', 'Masala films', 'Mysteries', 'Anirudh Ravichander', 'Podcasts', 'Live', 'Funk', 'Superhero movies', 'Kannada Cinema', 'Recently uploaded', 'New to you'
];

const Categories = () => {
  return (
    <div className="relative bg-yt-bg sticky top-0 z-40">
      <div className="flex gap-3 px-4 py-3 overflow-x-auto hide-scrollbar scroll-smooth">
        {categories.map((cat, i) => (
          <button 
            key={i} 
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap text-[14px] font-medium transition-colors cursor-pointer ${
              i === 0 
                ? 'bg-white text-[#0f0f0f]' 
                : 'bg-[#272727] text-white hover:bg-[#3f3f3f]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      
      {/* Right Gradient and Scroll Button - to match the strict YouTube look */}
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-yt-bg via-yt-bg/90 to-transparent flex items-center justify-end pr-2 pointer-events-none">
        <button className="w-10 h-10 flex items-center justify-center hover:bg-yt-hover rounded-full transition-colors pointer-events-auto cursor-pointer">
          <MdChevronRight size={24} className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default Categories;
