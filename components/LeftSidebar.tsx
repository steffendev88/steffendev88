'use client';

import { useState, useEffect } from 'react';

const LeftSidebar = () => {
  const [activeSection, setActiveSection] = useState('summary');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['summary', 'skills', 'experience', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Summary', href: '#summary', id: 'summary' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed left-4 top-4 z-50 rounded border border-[#233554] bg-[#112240] p-2 text-[#64ffda] lg:hidden"
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {mobileMenuOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </>
          ) : (
            <>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </>
          )}
        </svg>
      </button>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-[#0a192f]/95 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 flex w-full max-w-[380px] flex-col border-r border-[#233554] bg-[#0a192f] transition-transform ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex h-full flex-col px-8 py-20 sm:px-10 lg:px-12">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.3em] text-[#64ffda]">
              Resume Portfolio
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
              Steffen Hareide
            </h1>
            <h2 className="mt-4 text-xl font-medium tracking-tight text-slate-200">
              Senior Full Stack Engineer
            </h2>
            <p className="mt-6 max-w-sm text-base leading-7 text-[#a8b2d1]">
              Building scalable web platforms, high-performance APIs, and resilient cloud-native systems
              with a strong focus on reliability, maintainability, and delivery speed.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-[#233554] bg-[#112240] px-3 py-1.5">
                More og Romsdal, Norway
              </span>
              <a
                href="mailto:steffenhareide.dev@gmail.com"
                className="rounded-full border border-[#233554] bg-[#112240] px-3 py-1.5 hover:border-[#64ffda] hover:text-[#64ffda]"
              >
                steffenhareide.dev@gmail.com
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:steffenhareide.dev@gmail.com"
                className="rounded-md border border-[#64ffda] px-4 py-3 text-sm font-medium text-[#64ffda] transition-colors hover:bg-[#64ffda]/10"
              >
                Email Me
              </a>
              <a
                href="#experience"
                onClick={() => setActiveSection('experience')}
                className="rounded-md border border-[#233554] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-[#64ffda] hover:text-[#64ffda]"
              >
                View Experience
              </a>
            </div>
          </div>

          <nav className="mt-14 flex-1">
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center font-mono text-sm uppercase tracking-[0.3em] transition-colors ${
                      activeSection === item.id ? 'text-[#64ffda]' : 'text-[#8892b0] hover:text-[#64ffda]'
                    }`}
                  >
                    <span className={`mr-3 h-[1px] bg-[#64ffda] transition-all ${activeSection === item.id ? 'w-10' : 'w-6'}`}></span>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto">
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/steffen-hareide-44259b369/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-[#233554] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-[#64ffda] hover:text-[#64ffda]"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/steffendev88"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-[#233554] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-[#64ffda] hover:text-[#64ffda]"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default LeftSidebar;
