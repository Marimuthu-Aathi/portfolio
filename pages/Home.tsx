import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, SKILLS, DUMMY_PDF } from '../constants';
import { IconRenderer } from '../components/Icons';

const SKILL_LEVELS = [
  { name: 'C# (.NET 6/7, .NET Core)', level: 90 },
  { name: 'REST API / Microservices', level: 85 },
  { name: 'ADO.NET / EF / LINQ', level: 80 },
  { name: 'HTML5, CSS3, JavaScript', level: 88 },
  { name: 'Microsoft Azure', level: 75 },
  { name: 'SQL Server', level: 82 },
  { name: 'Angular', level: 70 },
  { name: 'React', level: 72 },
];

const Home: React.FC = () => {
  const featuredProjects = PROJECTS.filter(p => p.featured).slice(0, 3);
  const featuredSkills = SKILLS.slice(0, 4);

  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="relative px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>

        <div className="relative pt-12 md:pt-24 max-w-4xl">
          <h2 className="text-primary-500 font-display font-bold text-lg mb-4 tracking-widest uppercase">
            Senior Fullstack Developer
          </h2>

          <h1 className="text-5xl md:text-8xl font-display font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-8">
            Crafting Digital <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 via-indigo-500 to-blue-500 bg-[length:200%_auto] animate-gradient">
              Masterpieces.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto font-light">
            Professional portfolio of a Senior Full Stack Developer specializing in C#, .NET, and modern cloud technologies Building scalable, secure, and high-performance applications for real-world business needs.          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/projects"
              className="w-full sm:w-auto px-10 py-5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-2xl transition-all hover:shadow-[0_0_25px_rgba(139,92,246,0.4)] active:scale-95 text-center"
            >
              View Projects
            </Link>

            <a
              href="src/Marimuthu-resume.pdf"
              download="Marimuthu-Resume.pdf"
              className="w-full sm:w-auto px-10 py-5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-bold rounded-2xl transition-all hover:bg-slate-50 dark:hover:bg-white/10 active:scale-95 text-center shadow-sm"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* Skills Teaser (UNCHANGED)
      <section className="px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featuredSkills.map((skill) => (
            <div
              key={skill.name}
              className="p-8 rounded-3xl glass-panel group transition-all hover:-translate-y-2 hover:shadow-xl border border-transparent hover:border-primary-500/20"
            >
              <div className="text-primary-500 mb-6 block group-hover:scale-110 transition-transform duration-300">
                <IconRenderer name={skill.icon} className="w-12 h-12" />
              </div>
              <h3 className="font-bold text-xl text-slate-900 dark:text-white">
                {skill.name}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">
                {skill.category}
              </p>
            </div>
          ))}
        </div>
      </section> */}

      {/* Skills Progress Section (NEW – UI MATCHED) */}
      <section className="px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
          {SKILL_LEVELS.map(skill => (
            <div key={skill.name}>
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-slate-900 dark:text-white">
                  {skill.name}
                </h4>
                <span className="text-sm text-slate-500">
                  {skill.level}%
                </span>
              </div>

              <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-600 rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects (UNCHANGED) */}
      <section className="px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-black dark:text-white">
              Featured Work
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg">
              A selection of my favorite recent projects.
            </p>
          </div>

          <Link
            to="/projects"
            className="group flex items-center text-primary-500 font-bold hover:underline underline-offset-8 transition-all"
          >
            See all projects
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map(project => (
            <div
              key={project.id}
              className="group overflow-hidden rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 transition-all hover:shadow-2xl"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Link
                    to="/projects"
                    className="px-8 py-3 bg-white text-primary-600 rounded-2xl font-black shadow-lg"
                  >
                    View Details
                  </Link>
                </div>
              </div>

              <div className="p-8">
                <div className="flex gap-2 mb-4">
                  {project.tags.slice(0, 2).map(tag => (
                    <span
                      key={tag}
                      className="text-[10px] font-bold uppercase tracking-wider text-primary-500 bg-primary-500/10 px-3 py-1.5 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-display font-black text-slate-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section (UNCHANGED) */}
      <section className="px-6 max-w-5xl mx-auto text-center pb-24">
        <div className="p-12 md:p-24 rounded-[3rem] bg-primary-600 dark:bg-primary-900 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-6">
              Let's build something <br />extraordinary together.
            </h2>

            <p className="text-primary-100 text-lg md:text-xl mb-12 max-w-xl mx-auto font-light">
              Currently open for new projects and collaborations. If you have an idea, let's bring it to life.
            </p>

            <Link
              to="/contact"
              className="inline-block px-12 py-6 bg-white text-primary-700 font-black text-lg rounded-2xl hover:bg-primary-50 transition-all shadow-xl active:scale-95"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
