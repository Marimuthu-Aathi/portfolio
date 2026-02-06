import React from 'react';
import { SKILLS } from '../constants';
import { IconRenderer } from '../components/Icons';

const Skills: React.FC = () => {
  const categories = ['Frontend', 'Backend', 'Tools & Tech'];

  return (
    <div className="max-w-7xl mx-auto px-6 space-y-20">
      {/* Header */}
      <div className="max-w-3xl">
        <h2 className="text-primary-500 font-display font-bold text-lg mb-4 tracking-widest uppercase">
          Expertise
        </h2>
        <h1 className="text-5xl md:text-7xl font-display font-black text-slate-900 dark:text-white leading-tight mb-8">
          Technology stack & core skills.
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 font-light">
          A production-proven technology stack focused on building scalable, secure, and
          high-performance applications using .NET, cloud platforms, and modern frontend frameworks.
        </p>
      </div>

      {/* Skill Categories */}
      <div className="space-y-24">
        {categories.map((category) => (
          <section key={category}>
            <div className="flex items-center gap-6 mb-12">
              <h3 className="text-3xl font-display font-black text-slate-900 dark:text-white whitespace-nowrap">
                {category}
              </h3>
              <div className="h-px bg-slate-200 dark:bg-white/10 w-full"></div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
              {SKILLS.filter(s => s.category === category).map((skill) => (
                <div
                  key={skill.name}
                  className="p-8 rounded-[2rem] glass-panel group hover:border-primary-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="text-primary-500 mb-8 block group-hover:scale-110 transition-transform duration-500">
                    <IconRenderer name={skill.icon} className="w-14 h-14" />
                  </div>

                  <h4 className="text-xl font-display font-bold text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors">
                    {skill.name}
                  </h4>

                  <div className="mt-6 h-1 w-0 bg-primary-500 group-hover:w-full transition-all duration-700 rounded-full"></div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Learning Section */}
      <section className="bg-slate-50 dark:bg-white/5 p-12 md:p-20 rounded-[3rem] text-center border border-slate-200 dark:border-white/10">
        <h3 className="text-3xl font-display font-black text-slate-900 dark:text-white mb-6">
          Continuous Improvement
        </h3>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
          I continuously refine my expertise across C#, .NET Core, REST APIs, microservices,
          SQL Server, and Microsoft Azure. My focus remains on cloud-native architectures,
          containerized deployments, CI/CD pipelines, and engineering practices that support
          long-term scalability and maintainability.
        </p>
      </section>
    </div>
  );
};

export default Skills;
