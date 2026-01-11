
import React from 'react';

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 reveal">
          <span className="h-px w-12 bg-indigo-500"></span>
          Milestones & Achievements
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Achievement 1 */}
          <div className="group relative p-8 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl reveal">
            <div className="absolute top-6 right-8 text-indigo-500/20 group-hover:text-indigo-500/40 transition-colors">
              <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l2.4 7.4h7.6l-6.1 4.5 2.3 7.1-6.2-4.4-6.2 4.4 2.3-7.1-6.1-4.5h7.6z"/>
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">World Record Holder</h3>
            <p className="text-indigo-400 font-semibold mb-3">Longest Talkathon (Team Event)</p>
            <p className="text-slate-400 leading-relaxed mb-4">
              A testament to elite communication skills, collaborative teamwork, and extreme endurance. 
              Successfully delivered continuous performance as part of a world-record-breaking initiative.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-800 text-xs text-slate-400 rounded-full">Resilience</span>
              <span className="px-3 py-1 bg-slate-800 text-xs text-slate-400 rounded-full">Communication</span>
              <span className="px-3 py-1 bg-slate-800 text-xs text-slate-400 rounded-full">Global Record</span>
            </div>
          </div>

          {/* Achievement 2 */}
          <div className="group relative p-8 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl reveal">
            <div className="absolute top-6 right-8 text-indigo-500/20 group-hover:text-indigo-500/40 transition-colors">
              <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">District-Level Badminton Player</h3>
            <p className="text-indigo-400 font-semibold mb-3">Competitive Sports Excellence</p>
            <p className="text-slate-400 leading-relaxed mb-4">
              Represented the district with unwavering focus and competitive spirit. 
              Sports helped cultivate the discipline and strategic mindset necessary for high-stakes leadership.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-800 text-xs text-slate-400 rounded-full">Discipline</span>
              <span className="px-3 py-1 bg-slate-800 text-xs text-slate-400 rounded-full">Focus</span>
              <span className="px-3 py-1 bg-slate-800 text-xs text-slate-400 rounded-full">Competitive Strategy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
