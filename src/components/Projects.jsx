import SectionHeading from './SectionHeading.jsx';
import { profile, projects } from '../data.js';

const techGroups = [
  {
    tech: 'React + Vite',
    label: 'React + Vite',
    description: 'Aplicaciones web modernas con React, Vite y Tailwind CSS.',
  },
  {
    tech: 'TypeScript',
    label: 'TypeScript',
    description: 'Plataformas tipadas y sitios institucionales a escala.',
  },
  {
    tech: 'JavaScript',
    label: 'JavaScript',
    description: 'Soluciones de comercio electrónico y negocio.',
  },
  {
    tech: 'HTML / CSS',
    label: 'HTML / CSS',
    description: 'Landing pages y diseño web responsive.',
  },
  {
    tech: 'Sistemas de gestión',
    label: 'Sistemas de gestión',
    description: 'Sistemas desarrollados para empresas e instituciones del Perú.',
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="bg-night-alt py-24 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          label="04 / Proyectos"
          title="Proyectos"
          highlight="destacados"
          subtitle="Sistemas profesionales y repositorios de código abierto, organizados por tecnología."
        />

        <div className="space-y-14">
          {techGroups.map((group) => {
            const items = projects.filter((project) => project.tech === group.tech);
            if (!items.length) return null;

            return (
              <div key={group.tech}>
                <div className="reveal mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <h3 className="font-display text-[21px] font-bold">
                      {group.label}
                    </h3>
                    <p className="mt-1 text-[13px] text-muted">{group.description}</p>
                  </div>
                  <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-[11.5px] font-semibold text-blue-400">
                    {items.length} {items.length === 1 ? 'proyecto' : 'proyectos'}
                  </span>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {items.map((project) => (
                    <article
                      key={project.number}
                      tabIndex="0"
                      className="reveal group rounded-2xl border border-white/10 bg-surface p-7 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 sm:p-8"
                    >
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
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="reveal mt-10 text-center">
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
