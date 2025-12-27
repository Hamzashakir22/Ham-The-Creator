import React from 'react';
import image from '../assets/Winter-Collection.jpg'

const HeroSection = () => {
  return (
    <section className="relative w-full h-[90vh] flex flex-col md:flex-row items-center px-10 md:px-20 overflow-hidden bg-[white] border">
      
      {/* Left Content Section */}
      <div className="flex-1 z-10 py-10 md:py-0">
        <h2 className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
          WINTER NEW ARRIVAL <hr></hr>
        </h2>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          WINTER <br /> 
          <span className="text-red-600">COLLECTION</span>
        </h1>
        <p className="text-gray-600 max-w-md mb-8 leading-relaxed">
          I'm HAMZA, A Creator Focused On Blending Minimalist Design With Powerful 
          Functionality. Welcome To My Creative Space.
        </p>
        <div className="flex gap-4">
          <button className="border border-black px-8 py-1 rounded-full hover:bg-black hover:text-white transition-all">
            <a href="tel:+923259109176">CALL</a>
                      </button>
        </div>
      </div>

      {/* Right Image/Visual Section */}
      <div className="flex-1 w-full h-full relative">
        <div className="absolute inset-0 flex justify-center items-center">
          {/* A styled box or placeholder for your main visual */}
          <div className="w-[80%] h-[90%] bg-gray-200 rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-105">
             <img 
               src={image} 
               alt="Creative Workspace"
               className="w-full h-full object-cover"
             />
          </div>
        </div>
        
        {/* Floating Decorative Element */}
        <div className="absolute bottom-10 right-10 bg-white p-4 shadow-lg rounded-lg hidden lg:block animate-bounce">
            <p className="text-xs font-bold uppercase">NEW ARRIVAL</p>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;