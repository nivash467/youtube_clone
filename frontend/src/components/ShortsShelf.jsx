import React from 'react';
import { SiYoutubeshorts } from 'react-icons/si';
import { MdOutlineMoreVert } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { shortsVideos } from '../data/videos';

const ShortsShelf = () => {
  return (
    <div className="flex flex-col py-6 px-4 my-6 border-t border-b border-[#272727] w-full text-white mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <SiYoutubeshorts size={24} className="text-yt-red" />
          <h2 className="text-[20px] font-bold tracking-tight">Shorts</h2>
        </div>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4 snap-x hide-scrollbar scroll-smooth">
        {shortsVideos.map((short, idx) => (
          <Link key={idx} to="/" className="flex flex-col gap-2 cursor-pointer w-[160px] sm:w-[214px] shrink-0 group snap-start">
            <div className="relative w-[160px] sm:w-[214px] h-[284px] sm:h-[380px] rounded-xl overflow-hidden bg-gray-800 shrink-0">
               <img src={short.thumbnail} alt={short.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
               <button className="absolute right-1 top-1 opacity-0 group-hover:opacity-100 p-1.5 bg-black/50 hover:bg-black/80 rounded-full transition-opacity z-10">
                  <MdOutlineMoreVert size={20} className="text-white" />
               </button>
               <div className="absolute bottom-2 right-2 px-1 bg-black/60 rounded text-[11px] font-medium text-white">
                 <SiYoutubeshorts size={10} className="inline mr-1" />
                 {Math.floor(Math.random() * 60)}s
               </div>
            </div>
            <div className="flex flex-col mt-1 pr-4">
              <h3 className="font-medium text-[16px] leading-[1.3] line-clamp-2">{short.title}</h3>
              <span className="text-[#AAAAAA] text-[14px] mt-1">{short.views}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ShortsShelf;
