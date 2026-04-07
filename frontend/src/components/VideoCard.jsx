import React from 'react';
import { Link } from 'react-router-dom';
import { MdMoreVert, MdCheckCircle } from 'react-icons/md';

const VideoCard = ({ video }) => {
  return (
    <Link to={`/video/${video.id}`} className="flex flex-col gap-3 group cursor-pointer w-full mb-6">
      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#222222]">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
        />
        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[12px] font-medium px-1.5 py-0.5 rounded">
          {video.duration || '10:00'}
        </span>
      </div>
      <div className="flex gap-3 pr-6 relative">
        <div className="w-9 h-9 mt-0.5 rounded-full flex-shrink-0 cursor-pointer overflow-hidden bg-yt-hover">
           <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${video.channel}&backgroundColor=272727`} alt="avatar" className="w-full h-full" />
        </div>
        <div className="flex flex-col">
          <h3 className="text-white font-medium text-[16px] leading-[1.4] line-clamp-2 pr-4">
            {video.title}
          </h3>
          <span className="text-[#AAAAAA] text-[14px] mt-1 hover:text-white transition-colors cursor-pointer w-max flex items-center">
            {video.channel}
            <MdCheckCircle size={14} className="ml-1 text-[#AAAAAA] shrink-0" />
          </span>
          <span className="text-[#AAAAAA] text-[14px] flex items-center">
            {video.views} <span className="mx-1 text-[10px]">•</span> {video.timestamp}
          </span>
        </div>
        <button className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 p-1.5 hover:bg-yt-hover rounded-full text-white cursor-pointer transition-opacity">
            <MdMoreVert size={20} />
        </button>
      </div>
    </Link>
  );
};

export default VideoCard;
