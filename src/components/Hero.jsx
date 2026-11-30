import Icon from './Icon.jsx';
import { profile } from '../data.js';

const checks = [
  'Desarrollo de sistemas informáticos',
  'Docencia y formación tecnológica',
  'AutoCAD, MS Project y S-10',
  'Inteligencia artificial local (Ollama, LangChain)',
];

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-24 pt-40 sm:pt-44">
      <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-32 -top-40 h-[480px] w-[480px] rounded-full bg-brand/20 blur-[100px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[100px]" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-[70px]">
        <div className="reveal">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-accent">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent shadow-[0_0_0_0_rgba(34,211,238,0.6)]" />
            Disponible para nuevos proyectos
          </span>

          <h1 className="mt-6 font-display text-[clamp(36px,5vw,60px)] font-bold leading-[1.12]">
            Hola, soy <span className="gradient-text">Jorge Eduardo</span>
            <br />
            Cuellar Velásquez
          </h1>
          <p className="mt-5 text-[clamp(16px,2vw,19px)] font-semibold text-[#c7d2e8]">{profile.role}</p>
          <p className="mt-4 max-w-[600px] text-[15.5px] text-muted">
            Con <strong className="text-ink">24 años de experiencia</strong> desarrollando sistemas de apoyo a la gerencia, impartiendo formación en tecnología y gestionando proyectos técnicos y administrativos en el Perú.
          </p>

          <div className="mt-9 flex flex-wrap gap-3.5">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos <Icon name="arrow" className="h-[17px] w-[17px]" />
            </a>
            <a href="#contacto" className="btn btn-secondary">
              <Icon name="mail" className="h-[17px] w-[17px]" /> Contactarme
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-3 text-[13.5px] text-muted sm:flex-row sm:gap-6">
            <span className="inline-flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-accent" /> {profile.location}</span>
            <span className="inline-flex items-center gap-2"><Icon name="clock" className="h-4 w-4 text-accent" /> 24+ años de experiencia</span>
          </div>
        </div>

        <div className="reveal group relative max-w-[560px] rounded-3xl border border-white/10 bg-gradient-to-br from-[#181f3c]/95 to-[#0f162a]/95 p-8 shadow-lg backdrop-blur-md transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus-within:ring-2 focus-within:ring-blue-500">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="h-[82px] w-[82px] shrink-0 overflow-hidden rounded-2xl ring-2 ring-white/15">
              <img
                src={profile.avatar}
                alt="Foto de perfil de Jorge Eduardo Cuellar Velásquez"
                width="82"
                height="82"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div>
              <h2 className="font-display text-[19px] font-bold transition-colors duration-200 group-hover:text-blue-400">Jorge E. Cuellar V.</h2>
              <p className="text-[12.5px] font-medium text-accent">Especialista en Computación e Informática</p>
            </div>
          </div>
          <div className="my-6 h-px bg-white/10" />
          <ul className="grid gap-3.5">
            {checks.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[13.5px] text-[#cbd5e8]">
                <span className="font-bold text-accent">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex cursor-pointer items-center gap-2.5 text-[13px] text-muted transition-colors duration-200 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Icon name="github" className="h-[17px] w-[17px]" /> github.com/jcuellarv1966
          </a>
        </div>
      </div>

      <a href="#sobre-mi" aria-label="Desplazarse a la siguiente sección" className="absolute bottom-7 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-3xl border border-white/15 pt-2 sm:flex">
        <span className="scroll-dot h-2 w-1 rounded-full bg-accent" />
      </a>
    </section>
  );
}
