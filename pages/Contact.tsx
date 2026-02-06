
import React, { useState } from 'react';
import { IconRenderer } from '../components/Icons';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Replace with actual phone number in international format
  const WHATSAPP_NUMBER = "15551234567";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    const text = `Hello Marimuthu! My name is ${formData.name}. \n\nEmail: ${formData.email} \n\nMessage: ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/9600337293?text=${encodedText}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  const contactMethods = [
    { label: 'Email Me', value: 'mari257muthu@gmail.com', icon: 'gmail', href: 'mailto:mari257muthu@gmail.com' },
    { label: 'Phone', value: '+91 9600337293', icon: 'phone', href: 'tel:+919600337293' },
    { label: 'Location', value: 'Tamil Nadu, India', icon: 'location', href: 'https://www.google.com/search?q=tamilnadu+district&sca_esv=ddb7776553fb21fe&sxsrf=ANbL-n57yxfYnentNRSOw5mIl-C-KcxIEA%3A1770368876155&ei=bK-FaaucCYOgnesP2o2m6AE&biw=1680&bih=962&oq=tamilnadu&gs_lp=Egxnd3Mtd2l6LXNlcnAiCXRhbWlsbmFkdSoCCAAyChAAGLADGNYEGEcyChAAGLADGNYEGEcyChAAGLADGNYEGEcyChAAGLADGNYEGEcyChAAGLADGNYEGEcyDRAAGLADGNYEGEcYyQMyChAAGLADGNYEGEcyDhAAGIAEGLADGJIDGIoFMg4QABiABBiwAxiSAxiKBTINEAAYgAQYsAMYQxiKBTINEAAYgAQYsAMYQxiKBTIOEAAYsAMY5AIY1gTYAQEyDhAAGLADGOQCGNYE2AEBMg4QABiwAxjkAhjWBNgBATITEC4YgAQYsAMYQxjIAxiKBdgBATITEC4YgAQYsAMYQxjIAxiKBdgBATITEC4YgAQYsAMYQxjIAxiKBdgBATITEC4YgAQYsAMYQxjIAxiKBdgBAUjgD1AAWABwAXgBkAEAmAEAoAEAqgEAuAEByAEAmAIBoAIKmAMAiAYBkAYSugYGCAEQARgJkgcBMaAHALIHALgHAMIHAzMtMcgHCYAIAA&sclient=gws-wiz-serp' },
  ];

  const socialLinks = [
    { name: 'github', label: 'GitHub', href: 'https://github.com/dashboard' },
    { name: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/marimuthu-a-07a9b820/' },
    { name: 'gmail', label: 'Gmail', href: 'mailto:mari257muthu@gmail.com' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 space-y-24">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-display font-black text-slate-900 dark:text-white leading-tight mb-8">
          Let's talk.
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-light">
          Have a project in mind or just want to say hi? I'd love to hear from you.
        </p>
      </div>

      <div className="space-y-16">
        {/* Contact Info Card - Responsive Horizontal on Desktop, Vertical on Mobile */}
        <div className="flex justify-center w-full">
          <div className="w-full max-w-6xl p-10 md:p-16 rounded-[3rem] glass-panel relative overflow-hidden group border border-transparent hover:border-primary-500/20 transition-all duration-500 shadow-2xl text-center flex flex-col items-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-primary-500/5 rounded-full blur-[100px] group-hover:bg-primary-500/10 transition-all duration-1000 -translate-y-1/2"></div>

            <h3 className="text-3xl font-display font-black text-slate-900 dark:text-white mb-4 relative z-10">Contact Info</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-12 font-light text-lg relative z-10 max-w-2xl">I'm currently available for freelance work and strategic leadership roles.</p>

            {/* Items Container: Vertical on mobile (flex-col), Horizontal on md+ (md:flex-row) */}
            <div className="relative z-10 w-full flex flex-col md:flex-row flex-wrap items-center justify-center gap-12 md:gap-20 lg:gap-32">
              {contactMethods.map((method) => (
                <a key={method.label} href={method.href} className="flex flex-col items-center gap-4 text-slate-600 dark:text-slate-300 hover:text-primary-500 transition-all group/item text-center">
                  <div className="w-16 h-16 rounded-3xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center group-hover/item:scale-110 group-hover/item:bg-primary-500 group-hover/item:text-white group-hover/item:border-primary-500 transition-all shadow-sm">
                    <IconRenderer name={method.icon} className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-2">
                      {method.label}
                    </p>
                    <p className="text-lg md:text-xl font-display font-bold">
                      {method.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-20 pt-12 border-t border-slate-200 dark:border-white/10 relative z-10 w-full flex flex-col items-center">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-8">Social Ecosystem</p>
              <div className="flex justify-center gap-6">
                {socialLinks.map(social => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center hover:scale-110 hover:-translate-y-1 transition-all active:scale-95 shadow-xl hover:shadow-primary-500/30"
                    title={social.label}
                  >
                    <IconRenderer name={social.name} className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-4xl mx-auto w-full">
          <form onSubmit={handleSubmit} className="space-y-8 p-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-black uppercase tracking-widest text-slate-500 ml-2">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-8 py-5 rounded-[1.5rem] bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-lg"
                  placeholder="Enter your name"
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-black uppercase tracking-widest text-slate-500 ml-2">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-8 py-5 rounded-[1.5rem] bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-lg"
                  placeholder="Enter your email"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-black uppercase tracking-widest text-slate-500 ml-2">Project Details</label>
              <textarea
                rows={7}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-8 py-5 rounded-[1.5rem] bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white resize-none text-lg"
                placeholder="Tell me about your project, goals, and timeline..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitted}
              className={`w-full py-6 rounded-[1.5rem] font-black text-xl transition-all active:scale-95 shadow-2xl flex items-center justify-center gap-3 ${isSubmitted
                ? 'bg-green-500 text-white cursor-default'
                : 'bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-green-500/40'
                }`}
            >
              {isSubmitted ? (
                <>Success! Redirecting... ✨</>
              ) : (
                <>
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Connect via WhatsApp
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
