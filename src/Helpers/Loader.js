import React from 'react';
import '../Assets/css/loader.css';

const SkeletonLoader = () => {
    return (
        <React.Fragment>
            <div className="skeleton-container">
                <div className="skeleton-circle large"></div>
                <div className="skeleton-rect"></div>
                <div className="skeleton-circle"></div>
                <div className="skeleton-square"></div>
                <div className="skeleton-rect"></div>
                <div className="skeleton-circle"></div>
                <div className="skeleton-square"></div>
                <div className="skeleton-rect short"></div>
                <div className="skeleton-circle"></div>
            </div>
        </React.Fragment>
    );
};

export default SkeletonLoader;
