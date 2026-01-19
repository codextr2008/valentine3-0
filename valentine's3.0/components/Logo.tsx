
import React from 'react';

const Logo: React.FC<{ size?: number }> = ({ size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-sm"
    >
      {/* Background removed as requested */}
      
      {/* R/M Diagonal Initials */}
      <text 
        x="42" 
        y="45" 
        fontFamily="Serif, 'Times New Roman'" 
        fontSize="22" 
        fill="#1a1a1a" 
        textAnchor="middle"
      >
        R
      </text>
      
      <line x1="43" y1="52" x2="57" y2="35" stroke="#1a1a1a" strokeWidth="1.5" />
      
      <text 
        x="56" 
        y="55" 
        fontFamily="Serif, 'Times New Roman'" 
        fontSize="22" 
        fill="#1a1a1a" 
        textAnchor="middle"
      >
        M
      </text>
      
      {/* RM BROTHERS Text */}
      <text 
        x="50" 
        y="72" 
        fontFamily="sans-serif" 
        fontSize="6" 
        fontWeight="600" 
        fill="#1a1a1a" 
        textAnchor="middle" 
        letterSpacing="1.5"
      >
        RM BROTHERS
      </text>
    </svg>
  );
};

export default Logo;
