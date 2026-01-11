
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] -z-10"></div>

      <div className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-6 reveal">
          Kuzhali S
        </h1>
        <p className="text-lg md:text-2xl font-medium text-indigo-400 mb-8 tracking-wide reveal">
          Aspiring CTO | Startup Leader | Tech Enthusiast
        </p>
        <p className="text-slate-400 text-base md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto reveal">
          Bridging the gap between visionary business strategy and cutting-edge technology. 
          Dedicated to building scalable solutions and leading teams with a startup mindset.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal">
          <a 
            href="#contact" 
            className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-indigo-500/20"
          >
            Contact Me
          </a>
          <a 
            href="#about" 
            className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
          >
            About Me
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
