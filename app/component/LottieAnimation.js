'use client';
import React from 'react';
import Lottie from 'lottie-react';
import animationData from '../../public/animations/Radial-Blur.json'; // Update the path according to your folder structure

const LottieAnimation = ({ className }) => {
    return (
        <div className={`absolute top-0 left-0 w-full h-[50%] z-0 ${className} hidden lg:block`}>
            <Lottie animationData={animationData} loop={true} />
        </div>
    );
}

export default LottieAnimation;
