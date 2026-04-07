import React from 'react';
import VideoCard from './VideoCard';
import { videos as defaultVideos } from '../data/videos';

const VideoGrid = ({ sliceStart = 0, sliceEnd, videosData }) => {
  const currentVideos = videosData || defaultVideos;
  const displayVideos = sliceEnd ? currentVideos.slice(sliceStart, sliceEnd) : currentVideos.slice(sliceStart);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 px-4 pt-6 max-w-[2000px] mx-auto w-full">
      {displayVideos.map((video, idx) => (
        <VideoCard key={video.id || idx} video={video} />
      ))}
    </div>
  );
};

export default VideoGrid;
