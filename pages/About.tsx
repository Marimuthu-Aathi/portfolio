
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 space-y-32">
      {/* Hero / Intro Section - Center Aligned & Professional */}
      <section className="flex flex-col items-center text-center max-w-4xl mx-auto pt-12">
        <h2 className="text-primary-500 font-display font-bold text-sm mb-6 tracking-[0.3em] uppercase">The Engineer Behind the Code</h2>
        <h1 className="text-5xl md:text-8xl font-display font-black text-slate-900 dark:text-white leading-[1.1] mb-12">
          Precision in Design, <br />
          <span className="text-slate-400">Logic in Execution.</span>
        </h1>

        {/* Professional Portrait - Straight and Refined */}
        <div className="relative mb-16 group">
          <div className="absolute inset-0 bg-primary-500/20 rounded-[3rem] blur-2xl transform scale-90 group-hover:scale-100 transition-transform duration-700"></div>
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[3rem] overflow-hidden border-[12px] border-white dark:border-white/5 shadow-2xl z-10 bg-slate-200 dark:bg-white/10">
            <img
              src="src/image.png"
              alt="Marimuthu Professional Portrait"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
        </div>

        <div className="space-y-8 text-xl md:text-2xl text-slate-600 dark:text-slate-400 leading-relaxed font-light">
          <p>
            I'm a <span className="text-slate-900 dark:text-white font-medium">Senior Full Stack Developer</span> specializing in C#, .NET,
            and modern cloud technologies.
          </p>

          <p className="mt-6 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            I design and build scalable, secure, and high-performance applications focused on
            solving real-world business problems. With strong expertise across backend development,
            API design, and cloud-based architectures, I prioritize clean code, maintainable
            systems, and performance-driven solutions.
          </p>

          <p className="mt-6 text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            My work is guided by a balance of engineering excellence and practical impact—delivering
            software that is robust, efficient, and built to scale while aligning closely with
            business and user requirements.
          </p>
        </div>
      </section>

      {/* Philosophy Grid - More Structured & Professional */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-slate-200 dark:border-white/5 py-24">
        <div className="p-10 rounded-[2.5rem] bg-slate-50 dark:bg-white/5 border border-transparent hover:border-primary-500/20 transition-all group">
          <div className="w-12 h-12 bg-primary-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="text-2xl font-display font-black text-slate-900 dark:text-white mb-4">Philosophy</h3>
          <p className="text-slate-600 dark:text-slate-400 font-light leading-relaxed">
            I believe software should be built with long-term impact in mind. My approach focuses on clean architecture, performance, and security—ensuring systems are not only functional today but resilient and maintainable as they grow. Every technical decision is driven by real business needs, system stability, and future scalability.          </p>
        </div>

        <div className="p-10 rounded-[2.5rem] bg-slate-50 dark:bg-white/5 border border-transparent hover:border-primary-500/20 transition-all group">
          <div className="w-12 h-12 bg-indigo-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-2xl font-display font-black text-slate-900 dark:text-white mb-4">Core Values</h3>
          <ul className="space-y-4 text-slate-600 dark:text-slate-400 font-light">
            <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span> Clean & Maintainable Code</li>
            <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span> Scalable Architecture</li>
            <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span> Security & Reliability</li>
            <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span> Continuous Improvement</li>
          </ul>
        </div>

        <div className="p-10 rounded-[2.5rem] bg-slate-50 dark:bg-white/5 border border-transparent hover:border-primary-500/20 transition-all group">
          <div className="w-12 h-12 bg-blue-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-2xl font-display font-black text-slate-900 dark:text-white mb-4">Environment</h3>
          <p className="text-slate-600 dark:text-slate-400 font-light leading-relaxed">
            I work comfortably across distributed systems, cloud platforms, and collaborative teams. With experience in enterprise and product-based environments, I adapt easily to Agile workflows, cross-functional collaboration, and modern DevOps practices—delivering consistent results across diverse technical landscapes.          </p>
        </div>
      </section>

      {/* Final Statement */}
      <section className="text-center pb-24">
        <p className="text-sm font-black uppercase tracking-[0.5em] text-slate-400 mb-8 italic">Trust the Process.</p>
        <div className="text-3xl md:text-5xl font-display font-medium text-slate-900 dark:text-white max-w-3xl mx-auto leading-relaxed">
          "The best code is the code that goes unnoticed because it works so flawlessly."
        </div>
      </section>
    </div>
  );
};

export default About;
