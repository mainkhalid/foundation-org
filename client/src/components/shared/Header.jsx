import React from 'react';
import charImg from '../../assets/charity1.png'

 export const Header = ({ 
  title = "About Us", 
  subtitle = "",
  backgroundImage = charImg,
  overlayOpacity = "bg-opacity-60",
  textColor = "text-white",
  accentColor = "bg-orange-500",
  height = "h-64"
}) => {
  return (
    <div className={`relative ${height} w-full overflow-hidden`}>
      
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      
     
      <div className={`absolute inset-0 bg-black ${overlayOpacity}`} />
      
      
      <div className="relative h-full flex items-center px-8 md:px-16 lg:px-24">
        <div>
          <h1 className={`text-4xl md:text-5xl font-bold ${textColor} mb-2`}>
            {title}
          </h1>
          <div className={`w-16 h-1 ${accentColor}`} />
          {subtitle && (
            <p className={`mt-4 text-lg ${textColor} opacity-90`}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};