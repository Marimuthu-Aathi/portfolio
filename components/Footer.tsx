
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 dark:bg-[#0a0a0a] border-t border-slate-200 dark:border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <Link to="/" className="text-xl font-display font-black tracking-tighter text-slate-900 dark:text-white mb-2 block">
            Marimuthu<span className="text-primary-500">.</span>
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
            Designing and building digital experiences with precision, performance, and purpose.
          </p>
        </div>

        <div className="flex space-x-6">
          <a href="https://github.com/dashboard" className="text-slate-400 hover:text-primary-500 transition-colors">Github</a>
          <a href="https://www.linkedin.com/in/marimuthu-a-07a9b820/" className="text-slate-400 hover:text-primary-500 transition-colors">LinkedIn</a>
          <a href="mailto:mari257muthu@gmail.com" className="text-slate-400 hover:text-primary-500 transition-colors">Email</a>
        </div>

        <p className="text-xs text-slate-400 dark:text-slate-600 font-medium">
          &copy; {new Date().getFullYear()} APEX Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
