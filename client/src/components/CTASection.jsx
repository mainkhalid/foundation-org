import React from 'react';

const CTASection = ({ 
  title = "Join Us in Making a Difference",
  description = "Whether you want to volunteer, donate, or partner with us, there are many ways to get involved.",
  buttonText = "Get Involved",
  onButtonClick,
  bgColor = "bg-blue-500",
  buttonBgColor = "bg-white",
  buttonTextColor = "text-blue-500"
}) => {
  return (
    <section className={`py-16 px-4 ${bgColor}`}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          {title}
        </h2>
        <p className="text-lg text-white mb-8 opacity-90">
          {description}
        </p>
        <button 
          onClick={onButtonClick}
          className={`${buttonBgColor} ${buttonTextColor} px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition`}
        >
          {buttonText}
        </button>
      </div>
    </section>
  );
};

export default CTASection;