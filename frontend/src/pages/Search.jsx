import React, { useState, useRef, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import SearchVideoCard from '../components/SearchVideoCard';
import { videos } from '../data/videos';
import { MdFilterList } from 'react-icons/md';

import Categories from '../components/Categories';

const Search = () => {
  const { query } = useParams();
  
  // Start with the initial dummy videos, then append more on scroll
  const [results, setResults] = useState(videos);
  const [isLoading, setIsLoading] = useState(false);
  const observer = useRef();

  const lastElementRef = useCallback(node => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setIsLoading(true);
        setTimeout(() => {
          setResults(prev => {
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
    <div className="flex flex-col flex-1 overflow-y-auto w-full bg-yt-bg pb-10">
      <Categories />
      <div className="px-4 md:px-10 lg:px-24 py-6">
        <div className="flex justify-between items-center pb-2 border-b border-yt-border mb-4 max-w-5xl">
          <span className="text-sm font-medium text-yt-textSub">Showing results for <span className="font-bold text-white">"{query}"</span></span>
          <button className="flex items-center gap-2 hover:bg-yt-hover text-white px-4 py-1.5 rounded-full font-medium transition cursor-pointer">
            Filters <MdFilterList size={22} className="ml-1" /> 
          </button>
        </div>
        <div className="flex flex-col gap-4 w-full max-w-[1000px]">
          {results.map((video) => (
            <SearchVideoCard key={video.id} video={video} />
          ))}
        </div>
        
        {/* Loader and intersection target */}
        <div ref={lastElementRef} className="w-full flex justify-center py-8">
          {isLoading && (
            <div className="w-8 h-8 rounded-full border-4 border-yt-border border-t-red-600 animate-spin"></div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Search;
