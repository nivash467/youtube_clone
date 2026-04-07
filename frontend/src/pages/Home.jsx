import React, { useState, useRef, useCallback } from 'react';
import Categories from '../components/Categories';
import VideoGrid from '../components/VideoGrid';
import ShortsShelf from '../components/ShortsShelf';
import { videos } from '../data/videos';

const Home = () => {
  const [extraVideos, setExtraVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const observer = useRef();
  
  const lastElementRef = useCallback(node => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setIsLoading(true);
        setTimeout(() => {
          setExtraVideos(prev => {
            const newBatch = videos.map(v => ({ ...v, id: v.id + '-' + Date.now() + '-' + Math.random() }));
            return [...prev, ...newBatch];
          });
          setIsLoading(false);
        }, 1000); 
      }
    });
    
    if (node) observer.current.observe(node);
  }, [isLoading]);

  return (
    <>
      <div className="flex flex-col w-full h-full pb-10">
        <Categories />
        {/* Render first 3 videos then Shorts, then rest */}
        <VideoGrid sliceEnd={3} />
        <ShortsShelf />
        <VideoGrid sliceStart={3} />

        {extraVideos.length > 0 && (
          <VideoGrid videosData={extraVideos} />
        )}
        
        {/* Loader and intersection target */}
        <div ref={lastElementRef} className="w-full flex justify-center py-8">
          {isLoading && (
            <div className="w-8 h-8 rounded-full border-4 border-yt-border border-t-red-600 animate-spin"></div>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
