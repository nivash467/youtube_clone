import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdMenu, MdSearch, MdMic, MdNotifications, MdVideoCall } from 'react-icons/md';
import { FaYoutube } from 'react-icons/fa';

const Navbar = ({ toggleSidebar }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <nav className="flex justify-between items-center px-4 py-2 bg-yt-bg sticky top-0 z-50 h-[56px] w-full">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="p-2 hover:bg-yt-hover rounded-full transition-colors cursor-pointer hidden sm:block text-white">
          <MdMenu size={24} />
        </button>
        <Link to="/" className="flex items-center gap-1 cursor-pointer">
          <FaYoutube size={30} className="text-yt-red" />
          <span className="text-xl font-semibold tracking-tighter hidden sm:block text-white" style={{ fontFamily: 'Oswald, sans-serif' }}>YouTube<span className="text-[10px] text-gray-400 font-normal absolute ml-1 mt-0.5">IN</span></span>
        </Link>
      </div>
      
      <div className="flex items-center gap-2 flex-grow max-w-[720px] ml-4 sm:ml-10">
        <form onSubmit={handleSearch} className="flex w-full bg-[#121212] border border-[#303030] rounded-r-3xl rounded-l-3xl overflow-hidden focus-within:border-[#1c62b9]">
          <div className="flex-grow px-4 py-0.5 flex items-center">
            <input 
              type="text" 
              placeholder="Search" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-white outline-none placeholder-[#AAAAAA] text-[16px]"
            />
          </div>
          <button type="submit" className="px-5 py-1.5 bg-[#222222] border-l border-[#303030] hover:bg-[#303030] transition-colors flex items-center justify-center cursor-pointer text-white">
            <MdSearch size={24} />
          </button>
        </form>
        <button className="p-2.5 bg-[#181818] rounded-full hover:bg-[#303030] transition-colors flex-shrink-0 cursor-pointer hidden sm:block text-white">
          <MdMic size={24} />
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 ml-2 sm:ml-4 pl-2 text-white">
        <button className="hover:bg-yt-hover p-2 rounded-full transition-colors cursor-pointer hidden md:block">
          <MdVideoCall size={26} />
        </button>
        <button className="hover:bg-yt-hover p-2 rounded-full transition-colors cursor-pointer hidden sm:block relative">
          <MdNotifications size={24} />
          <span className="absolute top-1.5 right-1.5 bg-yt-red text-white text-[10px] font-bold px-1 rounded-full border border-yt-bg leading-tight">9+</span>
        </button>
        <div className="bg-[#005a3b] sm:ml-2 rounded-full w-8 h-8 flex items-center justify-center cursor-pointer text-white font-medium">
          N
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
