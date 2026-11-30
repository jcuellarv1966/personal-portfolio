import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { profile, projects } from '../data.js';

const tabs = [
  { tech: 'Todos', label: 'Todos', description: 'Todos los sistemas y repositorios publicados.' },
  { tech: 'React + Vite', label: 'React + Vite', description: 'Aplicaciones web modernas con React, Vite y Tailwind CSS.' },
  { tech: 'TypeScript', label: 'TypeScript', description: 'Plataformas tipadas y sitios institucionales a escala.' },
  { tech: 'JavaScript', label: 'JavaScript', description: 'Soluciones de comercio electrónico y negocio.' },
  { tech: 'HTML / CSS', label: 'HTML / CSS', description: 'Landing pages y diseño web responsive.' },
  { tech: 'Sistemas de gestión', label: 'Sistemas de gestión', description: 'Sistemas desarrollados para empresas e instituciones del Perú.' },
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('Todos');
  useReveal('#proyectos article.reveal', [activeTab]);

  const active = tabs.find((tab) => tab.tech === activeTab) ?? tabs[0];
  const items = activeTab === 'Todos' ? projects : projects.filter((project) => project.tech === activeTab);

  return (
    <section id="proyectos" className="bg-night-alt py-24 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          label="04 / Proyectos"
          title="Libreria de"
          highlight="Proyectos"
          subtitle="Sistemas profesionales y repositorios de código abierto, organizados por tecnología."
        />

        <div className="reveal mb-8 flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-surface p-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.tech}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.tech}
              onClick={() => setActiveTab(tab.tech)}
              className={`cursor-pointer rounded-lg px-4 py-2.5 text-[13px] font-semibold transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                activeTab === tab.tech
                  ? 'bg-gradient-to-r from-brand to-accent text-white shadow-[0_6px_18px_rgba(99,102,241,0.3)]'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {tab.label}
              <span className={`ml-2 text-[11px] ${activeTab === tab.tech ? 'text-white/80' : 'text-muted'}`}>
                {tab.tech === 'Todos' ? projects.length : projects.filter((p) => p.tech === tab.tech).length}
              </span>
            </button>
          ))}
        </div>

        <div key={activeTab} role="tabpanel" className="fade-in">
          <div className="mb-6 border-b border-white/10 pb-4">
            <p className="text-[13px] text-muted">{active.description}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {items.map((project, index) => (
              <article
                key={project.number}
                tabIndex="0"
                className={`reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-7 duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] transition-all hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 ${['delay-150', 'delay-300', 'delay-500', 'delay-700'][index % 4]} sm:p-8`}
              >
                <div
                  className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-70 transition-all duration-500 ease-in-out group-hover:scale-105 group-hover:opacity-85"
                  style={{ backgroundImage: `url(${project.image})` }}
                  aria-hidden="true"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-surface/40" aria-hidden="true" />

                <div className="relative z-10">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-display text-[32px] font-bold leading-none text-white/10">{project.number}</span>
                    <span className="rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1 text-[11.5px] font-semibold text-accent">{project.year}</span>
                  </div>
                  <h3 className="mb-1.5 font-display text-[19px] font-bold transition-colors duration-200 group-hover:text-blue-400">{project.title}</h3>
                  <p className="mb-3.5 text-[12.5px] font-semibold text-accent">{project.client}</p>
                  <p className="text-[13.5px] text-muted">{project.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex cursor-pointer items-center gap-1.5 border-b border-transparent text-[13px] font-semibold text-accent transition-all duration-200 hover:border-blue-400 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      Ver en GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="reveal mt-8 text-center">
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-[13px] font-semibold text-muted transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Ver todos los repositorios en GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
