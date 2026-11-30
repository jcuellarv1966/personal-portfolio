import SectionHeading from './SectionHeading.jsx';
import { profile, projects } from '../data.js';

export default function Projects() {
  return (
    <section id="proyectos" className="bg-night-alt py-24 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          label="04 / Proyectos"
          title="Proyectos"
          highlight="destacados"
          subtitle="Sistemas desarrollados para empresas e instituciones del Perú."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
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
            </article>
          ))}

          <article className="reveal group rounded-2xl border border-blue-500/30 bg-gradient-to-br from-brand/[0.16] to-accent/[0.07] p-7 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-[32px] font-bold leading-none text-white/10">→</span>
              <span className="rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1 text-[11.5px] font-semibold text-accent">GitHub</span>
            </div>
            <h3 className="mb-1.5 font-display text-[19px] font-bold transition-colors duration-200 group-hover:text-blue-400">Más proyectos próximamente</h3>
            <p className="mb-3.5 text-[12.5px] font-semibold text-accent">@jcuellarv1966</p>
            <p className="text-[13.5px] text-muted">
              Mi perfil de código abierto está en construcción. Sígueme para ver nuevos proyectos de programación e inteligencia artificial.
            </p>
            <a
              href={`${profile.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block cursor-pointer text-[13px] font-semibold text-accent transition-colors duration-200 hover:text-blue-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Ver perfil de GitHub <span>↗</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
