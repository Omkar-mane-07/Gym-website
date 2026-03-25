import React from 'react';
import resto from "../public/gym.jsx.jpg"; // Ensure path is correct

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black flex items-center">
      
      {/* Background Image Layer - Fixed Blur */}
      <div className="absolute inset-0 z-0">
        <img 
          src={resto} 
          alt="Gym Background" 
          className="w-full h-full object-cover object-center scale-100" 
          // Do NOT use filter: blur() or heavy contrast here
        />
        {/* This Black Overlay makes text readable without blurring the image */}
        <div className="absolute inset-0 bg-black/50 backdrop-brightness-75"></div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 px-8 md:px-20 w-full max-w-7xl mx-auto">
        <p className="text-red-600 font-bold tracking-[0.3em] uppercase mb-4 text-sm">
          High Performance Gym
        </p>
        <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black text-white leading-[0.85] tracking-tighter mb-8 italic uppercase">
          WORK <br /> 
          <span className="text-transparent stroke-text">HARDER</span>
        </h1>
        <p className="text-gray-200 text-lg md:text-xl max-w-md mb-10 leading-relaxed font-medium">
          Premium fitness facility focused on strength, results, and elite performance coaching.
        </p>
        <div className="flex flex-col sm:flex-row gap-6">
          <button className="bg-red-600 text-white px-12 py-5 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
            Join the Club
          </button>
        </div>
      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 2px white;
        }
      `}</style>
    </section>
  );
};

export default Hero;
