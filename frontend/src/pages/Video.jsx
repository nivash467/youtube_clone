import React from 'react';
import Navbar from '../components/Navbar';
import { useParams } from 'react-router-dom';

const Video = () => {
  const { id } = useParams();

  return (
    <div className="flex flex-col min-h-screen bg-[#0F0F0F] overflow-hidden">
      <Navbar />
      <div className="flex-1 overflow-y-auto px-4 lg:px-6 py-6 scrollbar-hide flex gap-6 lg:justify-center">
        <div className="w-full lg:max-w-[1000px]">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black mb-4">
             {/* Fake Video Player */}
             <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition">
                 <svg fill="currentColor" width="24" height="24" viewBox="0 0 24 24" className="text-white ml-1.5"><path d="M8 5v14l11-7z"></path></svg>
               </div>
             </div>
          </div>
          <h1 className="text-xl font-bold text-white mb-2">Video Title Playing... (id: {id})</h1>
          <div className="flex justify-between items-center bg-[#151515] p-4 rounded-xl">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500"></div>
               <div>
                 <h3 className="font-bold text-white">Channel Name</h3>
                 <p className="text-xs text-gray-400">1.2M subscribers</p>
               </div>
               <button className="bg-white text-black font-medium px-4 py-2 rounded-full ml-4 hover:bg-gray-200">Subscribe</button>
             </div>
             <div className="flex gap-2">
               <button className="bg-[#272727] text-white font-medium px-4 py-2 rounded-l-full hover:bg-[#3F3F3F] flex items-center gap-2 border-r border-[#3F3F3F]">
                 👍 24K
               </button>
               <button className="bg-[#272727] text-white font-medium px-4 py-2 rounded-r-full hover:bg-[#3F3F3F] flex items-center gap-2">
                 👎 
               </button>
               <button className="bg-[#272727] text-white font-medium px-4 py-2 rounded-full hover:bg-[#3F3F3F] ml-2">Share</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Video;
