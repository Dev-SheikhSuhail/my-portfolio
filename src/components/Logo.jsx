import React from 'react';
import { FaCode } from 'react-icons/fa';

const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
        <FaCode className="w-6 h-6 md:w-8 md:h-8" />
    </div>
  );
};

export default Logo;
