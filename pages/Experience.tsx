
import React from 'react';
import { EXPERIENCE } from '../constants';

const Experience: React.FC = () => {
  // We want chronological flow: 2016 (start) to Present (end).
  // EXPERIENCE is typically newest-first in the source, so we reverse it.
  const chronologicalExperience = [...EXPERIENCE].reverse();

  return (
    <div className="max-w-4xl mx-auto px-6 space-y-20 py-10">
      <div className="text-center">
        <h2 className="text-primary-500 font-display font-bold text-sm mb-6 tracking-[0.3em] uppercase">The Journey</h2>
        <h1 className="text-5xl md:text-8xl font-display font-black text-slate-900 dark:text-white leading-[1.1] mb-8">
          Career Evolution.
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-light max-w-2xl mx-auto">
          From academic foundations to leading enterprise frontend architectures.
        </p>
      </div>

      <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-white/10 before:to-transparent">
        {chronologicalExperience.map((item, index) => (
          <div key={`${item.company}-${item.role}-${index}`} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Pulsing Timeline Node */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-white dark:bg-[#0a0a0a] dark:border-white/10 text-primary-500 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-125 duration-500">
               <div className="w-3 h-3 rounded-full bg-primary-500 animate-pulse"></div>
            </div>

            {/* Content Card */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-8 md:p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-primary-500/20">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <time className="font-display font-black text-primary-500 text-sm tracking-widest bg-primary-500/10 px-4 py-1.5 rounded-full">{item.period}</time>
                {item.isCert && (
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-xl border border-green-500/20">Verification</span>
                )}
              </div>
              <h3 className="text-2xl font-display font-black text-slate-900 dark:text-white mb-1">{item.role}</h3>
              <p className="text-lg text-slate-500 dark:text-slate-400 font-medium mb-6">{item.company}</p>
              
              <ul className="space-y-4">
                {item.description.map((desc, i) => (
                  <li key={i} className="text-base text-slate-600 dark:text-slate-400 leading-relaxed font-light flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary-500 shrink-0 opacity-60"></span>
                    {desc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
