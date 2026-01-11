
import React from 'react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 px-6 bg-slate-950/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 reveal">
          <span className="h-px w-12 bg-indigo-500"></span>
          Education
        </h2>
        
        <div className="relative pl-8 border-l border-slate-800 reveal">
          <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 bg-indigo-500 rounded-full"></div>
          <div className="mb-2 text-sm font-semibold text-indigo-400 uppercase tracking-widest">Present</div>
          <h3 className="text-2xl font-bold text-white mb-2">Higher Secondary Education (Commerce)</h3>
          <p className="text-xl text-slate-300 mb-1">Best Matric Higher Secondary School</p>
          <p className="text-slate-400 mb-4">Class: 11th Standard</p>
          <div className="flex items-center text-slate-500 text-sm">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Tamil Nadu, India
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
