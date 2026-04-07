import React from 'react';
import Navbar from '../components/Navbar';

const Upload = () => {
  return (
    <div className="upload-page">
      <Navbar />
      <div className="upload-content" style={{ padding: '20px' }}>
        <h2>Upload Video Page</h2>
        {/* Upload form goes here */}
      </div>
    </div>
  );
};

export default Upload;
