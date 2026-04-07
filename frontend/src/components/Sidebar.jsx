import React from 'react';
import { Link } from 'react-router-dom';
import { MdHome, MdOutlineExplore, MdOutlineSubscriptions, MdOutlineHistory, MdOutlineWatchLater, MdThumbUpOffAlt, MdOutlinePlaylistPlay, MdOutlineVideoLibrary, MdOutlineFileDownload, MdChevronRight, MdMenu } from 'react-icons/md';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const mainLinks = [
    { icon: <MdHome size={24} />, text: 'Home' },
    { icon: <MdOutlineExplore size={24} />, text: 'Shorts' },
  ];
  
  const subLinks = [
    { icon: <MdOutlineSubscriptions size={24} />, text: 'Subscriptions' },
  ];

  const youLinks = [
    { icon: <MdOutlineHistory size={24} />, text: 'History' },
    { icon: <MdOutlinePlaylistPlay size={24} />, text: 'Playlists' },
    { icon: <MdOutlineWatchLater size={24} />, text: 'Watch later' },
    { icon: <MdThumbUpOffAlt size={24} />, text: 'Liked videos' },
    { icon: <MdOutlineVideoLibrary size={24} />, text: 'Your videos' },
    { icon: <MdOutlineFileDownload size={24} />, text: 'Downloads' },
  ];

  const Section = ({ links, inOverlay, title, showChevron }) => (
    <div className={`py-3 ${!inOverlay && 'border-b border-yt-border'}`}>
      {title && (
        <div className="flex items-center px-5 py-2 hover:bg-yt-hover cursor-pointer rounded-lg mx-2 group">
          <h3 className="font-semibold text-[16px] text-yt-text">{title}</h3>
          {showChevron && <MdChevronRight size={20} className="text-yt-text ml-1.5" />}
        </div>
      )}
      {links.map((link, idx) => (
        <Link 
          key={idx} 
          to="/" 
          onClick={inOverlay ? () => setIsOpen(false) : undefined}
          className={`flex items-center px-3 py-2.5 mx-3 rounded-lg hover:bg-yt-hover cursor-pointer transition-colors ${isOpen || inOverlay ? 'flex-row' : 'flex-col mx-0 py-4 justify-center'}`}
        >
          <div className="text-yt-text shrink-0">{link.icon}</div>
          <span className={`${isOpen || inOverlay ? 'ml-5 text-[14px]' : 'mt-1 text-[10px]'} font-normal text-yt-text whitespace-nowrap overflow-hidden text-ellipsis`}>
            {link.text}
          </span>
        </Link>
      ))}
    </div>
  );

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside 
        className={`bg-yt-bg h-full overflow-y-auto overflow-x-hidden hide-scrollbar hover:overflow-y-auto transition-all duration-300 z-50
          ${isOpen ? 'fixed lg:static w-[240px] left-0 shadow-2xl lg:shadow-none' : 'w-0 lg:w-[72px] absolute -left-full lg:static'}
        `}
      >
        {isOpen && (
          <div className="flex items-center px-4 h-[56px] lg:hidden w-full shrink-0 border-b border-yt-border">
             <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-yt-hover rounded-full mr-4 text-white">
               <MdMenu size={24} />
             </button>
             <span className="font-semibold text-lg text-white" style={{ fontFamily: 'Oswald, sans-serif' }}>YouTube</span>
          </div>
        )}

        <Section links={mainLinks} inOverlay={isOpen && window.innerWidth < 1024} />
        <Section links={subLinks} inOverlay={isOpen && window.innerWidth < 1024} />
        
        {isOpen ? (
          <>
            <Section title="You" showChevron={true} links={youLinks} inOverlay={isOpen && window.innerWidth < 1024} />
          </>
        ) : (
          <div className="py-2 hidden lg:block">
             <Link to="/" className="flex flex-col items-center py-4 hover:bg-yt-hover cursor-pointer text-yt-text rounded-lg mx-1 transition-colors">
                <MdOutlineVideoLibrary size={24} />
                <span className="mt-1 text-[10px] font-normal text-yt-text">You</span>
             </Link>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
