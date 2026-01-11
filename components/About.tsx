
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 bg-slate-950/50">
      <div className="max-w-4xl mx-auto reveal">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
          <span className="h-px w-12 bg-indigo-500"></span>
          Professional Summary
        </h2>
        <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
          <p>
            I am a driven professional with a deep-seated passion for the intersection of technology and business. 
            With an <span className="text-indigo-400 font-medium">Aspiring CTO</span> trajectory, my focus lies in harnessing 
            modern tech stacks to drive business growth and operational excellence.
          </p>
          <p>
            My background in <span className="text-indigo-400 font-medium">Business Administration</span> and my 
            <span className="text-indigo-400 font-medium"> Startup Mindset</span> allow me to approach technical challenges 
            with a leadership-first perspective. I believe that true innovation happens when robust technical foundations 
            are aligned with clear entrepreneurial goals.
          </p>
          <p>
            Whether it's managing teams or diving into full-stack development, I maintain a relentless focus on 
            efficiency, scalability, and long-term strategic impact.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
