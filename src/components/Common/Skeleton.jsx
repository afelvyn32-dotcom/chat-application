import React from 'react';
import './Skeleton.css';

export const SkeletonText = ({ lines = 1, width = '100%' }) => {
  return (
    <div className="skeleton-text">
      {Array(lines).fill().map((_, i) => (
        <div key={i} className="skeleton-line" style={{ width }}></div>
      ))}
    </div>
  );
};

export const SkeletonAvatar = ({ size = 40 }) => {
  return <div className="skeleton-avatar" style={{ width: size, height: size }}></div>;
};

export const SkeletonMessage = () => {
  return (
    <div className="skeleton-message">
      <SkeletonAvatar />
      <div className="skeleton-message-content">
        <SkeletonText lines={2} width="80%" />
      </div>
    </div>
  );
};