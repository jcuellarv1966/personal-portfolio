import SectionHeading from './SectionHeading.jsx';
import Icon from './Icon.jsx';
import { skillGroups } from '../data.js';

export default function Skills() {
  return (
    <section id="habilidades" className="bg-night-alt py-24 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          label="02 / Competencias"
          title="Mis"
          highlight="habilidades"
          subtitle="Herramientas y conocimientos adquiridos en más de dos décadas de trabajo y docencia."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <article
              key={group.title}
              tabIndex="0"
              className={`reveal group relative overflow-hidden rounded-2xl border p-7 duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 ${['delay-150', 'delay-300', 'delay-500', 'delay-700'][index % 4]} transition-all ${
                group.quote
                  ? 'border-blue-500/30 bg-gradient-to-br from-accent/[0.09] to-brand/[0.08]'
                  : 'border-white/10 bg-surface'
              }`}
            >
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-70 transition-all duration-500 ease-in-out group-hover:scale-105 group-hover:opacity-85"
                style={{ backgroundImage: `url(${group.image})` }}
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-surface/40" aria-hidden="true" />

              <div className="relative z-10">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-accent transition-all duration-300 ease-in-out group-hover:border-blue-500/40 group-hover:bg-blue-500/10 group-hover:text-blue-400">
                  <Icon name={group.iconName} className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <h3 className="mb-2 font-display text-[17px] font-bold transition-colors duration-200 group-hover:text-blue-400">{group.title}</h3>
                <p className={`min-h-[42px] text-[13px] text-muted ${group.quote ? 'italic' : ''}`}>{group.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
