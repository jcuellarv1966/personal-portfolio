import SectionHeading from './SectionHeading.jsx';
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
          {skillGroups.map((group) => (
            <article
              key={group.title}
              tabIndex="0"
              className={`reveal group rounded-2xl border p-7 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 ${
                group.quote
                  ? 'border-blue-500/30 bg-gradient-to-br from-accent/[0.09] to-brand/[0.08]'
                  : 'border-white/10 bg-surface'
              }`}
            >
              <div className="mb-3.5 text-[28px]">{group.icon}</div>
              <h3 className="mb-2 font-display text-[17px] font-bold transition-colors duration-200 group-hover:text-blue-400">{group.title}</h3>
              <p className={`min-h-[42px] text-[13px] text-muted ${group.quote ? 'italic' : ''}`}>{group.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
