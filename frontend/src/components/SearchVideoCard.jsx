import React from 'react';
import { Link } from 'react-router-dom';
import { MdMoreVert } from 'react-icons/md';

const SearchVideoCard = ({ video }) => {
  return (
    <Link to={`/video/${video.id}`} className="flex flex-col sm:flex-row gap-4 group cursor-pointer w-full mb-6">
      <div className="relative w-full sm:w-[360px] md:w-[500px] shrink-0 aspect-video rounded-xl overflow-hidden bg-[#222222]">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
        />
        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
          {video.duration || '10:00'}
        </span>
      </div>
      <div className="flex flex-col flex-1 mt-1 pr-6 relative">
        <h3 className="text-white font-normal text-lg md:text-[22px] leading-[1.3] line-clamp-2 pr-6">
          {video.title}
        </h3>
        <span className="text-[#AAAAAA] text-[12px] md:text-[14px] mt-1 flex items-center">
          {video.views} <span className="mx-1 text-[10px]">•</span> {video.timestamp}
        </span>
        
        <div className="flex items-center gap-2 my-4">
          <div className="w-6 h-6 rounded-full flex-shrink-0 cursor-pointer overflow-hidden bg-yt-hover">
             <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${video.channel}&backgroundColor=272727`} alt="avatar" className="w-full h-full" />
          </div>
          <span className="text-[#AAAAAA] text-[12px] md:text-[14px] hover:text-white transition-colors cursor-pointer">{video.channel}</span>
        </div>
        
        <p className="text-[#AAAAAA] text-[12px] md:text-[13px] line-clamp-1 md:line-clamp-2 leading-relaxed">
           Join us in this comprehensive walkthrough where we cover everything you need to know about {video.title}. Follow along and level up your skills quickly!
        </p>

        <button className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 p-1.5 hover:bg-yt-hover rounded-full text-white cursor-pointer">
            <MdMoreVert size={20} />
        </button>
      </div>
    </Link>
  );
};

export default SearchVideoCard;
