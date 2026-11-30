import SectionHeading from './SectionHeading.jsx';
import { education } from '../data.js';

export default function Education() {
  return (
    <section id="educacion" className="py-24 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          label="05 / Formación"
          title="Educación y"
          highlight="estudios"
          subtitle="Formación académica, técnica y permanente en tecnología."
        />

        <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {education.map((item, index) => (
            <article
              key={`${item.year}-${item.title}`}
              tabIndex="0"
              className={`reveal group rounded-2xl border p-6 duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 ${['delay-150', 'delay-300', 'delay-500', 'delay-700'][index % 4]} transition-all ${
                item.main
                  ? 'border-blue-500/30 bg-gradient-to-r from-brand/[0.14] to-accent/[0.06] sm:col-span-2 lg:col-span-3'
                  : 'border-white/10 bg-surface'
              }`}
            >
              <span className="text-[11.5px] font-bold uppercase tracking-widest text-accent">{item.year}</span>
              <h3 className="mb-2 mt-2.5 font-display text-[16px] font-bold transition-colors duration-200 group-hover:text-blue-400">{item.title}</h3>
              <p className="text-[13px] text-muted">{item.place}</p>
            </article>
          ))}
        </div>

        <div className="reveal mt-6 flex items-start gap-3.5 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-5">
          <span className="text-xl">📌</span>
          <p className="text-[13.5px] text-muted">
            <strong className="text-ink">Aprendizaje continuo:</strong> actualización permanente en Python, HTML, CSS, JavaScript, GitHub, ChatGPT, Ollama y LangChain, aplicada a la docencia en TEC DATA.
          </p>
        </div>
      </div>
    </section>
  );
}
