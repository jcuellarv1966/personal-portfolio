import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import { useReveal } from '../hooks/useReveal.js';
import { experience } from '../data.js';

const tabs = [
  ['laboral', 'Laboral'],
  ['docente', 'Docencia'],
  ['sistemas', 'Desarrollo de sistemas'],
];

function Timeline({ items }) {
  return (
    <div className="relative border-l-2 border-brand/40 pl-9">
      {items.map((item, index) => (
        <article key={`${item.title}-${item.period}`} className="relative mb-5 last:mb-0">
          <span className="absolute -left-[42px] top-6 h-4 w-4 rounded-full border-[3px] border-brand bg-night shadow-[0_0_0_4px_rgba(99,102,241,0.12)]" />
          <div tabIndex="0" className={`timeline-card reveal group rounded-2xl border border-white/10 bg-surface p-6 duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] transition-all hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 ${['delay-150', 'delay-300', 'delay-500', 'delay-700'][index % 4]} sm:p-[26px]`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-[16.5px] font-bold transition-colors duration-200 group-hover:text-blue-400">{item.title}</h3>
              <span className="whitespace-nowrap text-xs font-semibold text-accent">{item.period}</span>
            </div>
            <p className="mb-2.5 mt-1.5 text-[13px] font-medium text-[#c7d2e8]">{item.company}</p>
            <p className="text-[13.5px] text-muted">{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Experience() {
  const [activeTab, setActiveTab] = useState('laboral');
  useReveal('#experiencia .timeline-card.reveal', [activeTab]);

  return (
    <section id="experiencia" className="py-24 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          label="03 / Trayectoria"
          title="Experiencia"
          highlight="laboral"
          subtitle="Una carrera que combina tecnología, gestión, docencia y obras."
        />

        <div className="reveal mb-10 inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-surface p-1.5">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`rounded-lg px-4 py-2.5 text-[13px] font-semibold transition-all ${
                activeTab === id
                  ? 'bg-gradient-to-r from-brand to-accent text-white shadow-[0_6px_18px_rgba(99,102,241,0.3)]'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div key={activeTab} role="tabpanel" className="fade-in">
          <Timeline items={experience[activeTab]} />
        </div>
      </div>
    </section>
  );
}
