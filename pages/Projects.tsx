
import React, { useState } from 'react';
import { PROJECTS, CERTIFICATES } from '../constants';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const allTags = ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.tags)))];

  const filteredProjects = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(filter));

  return (
    <div className="max-w-7xl mx-auto px-6 space-y-24">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-display font-black text-slate-900 dark:text-white leading-tight mb-8">
          The Portfolio.
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 font-light">
          A collection of digital products, experiments, and technical explorations.
        </p>
      </div>

      {/* Projects Section */}
      <div className="space-y-12">
        {/* Filter Chips */}
        <div className="flex flex-wrap justify-center gap-3">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === tag
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20'
                : 'bg-white dark:bg-white/5 text-slate-500 hover:text-primary-500 border border-slate-200 dark:border-white/10'
                }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group relative rounded-3xl overflow-hidden border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 shadow-sm transition-all hover:shadow-2xl">
              <div className="aspect-video overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-primary-500 bg-primary-500/10 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <h3 className="text-3xl font-display font-black text-slate-900 dark:text-white mb-4">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 font-light text-lg mb-8 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex items-center justify-center">
                  <a href={project.liveUrl} className="flex items-center text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors">
                    View Website
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications Section
      <div className="pt-12 border-t border-slate-200 dark:border-white/5 space-y-16 pb-12">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 dark:text-white mb-4">Certifications</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Industry-recognized validations of technical mastery and cloud architecture.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CERTIFICATES.map((cert) => (
            <div key={cert.id} className="p-8 rounded-[2.5rem] glass-panel border border-transparent hover:border-primary-500/30 transition-all duration-500 group flex flex-col h-full">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-6 relative">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <span className="absolute bottom-4 left-4 bg-primary-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{cert.date}</span>
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">{cert.title}</h3>
              <p className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">{cert.issuer}</p>
              <p className="text-slate-600 dark:text-slate-400 text-sm font-light leading-relaxed flex-grow">
                {cert.description}
              </p>
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/5">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-black rounded-xl hover:bg-primary-500 dark:hover:bg-primary-500 hover:text-white transition-all group/btn shadow-lg"
                >
                  Show View
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          ))} */}
      {/* </div> */}
    </div>
  );
};

export default Projects;
