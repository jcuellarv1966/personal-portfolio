import SectionHeading from './SectionHeading.jsx';
import { highlights, personalInfo } from '../data.js';

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          label="01 / Perfil"
          title="Sobre"
          highlight="mí"
          subtitle="Trayectoria, compromiso y pasión por la tecnología."
        />

        <div className="grid items-start gap-11 lg:grid-cols-[1.2fr_0.8fr] lg:gap-[46px]">
          <div className="reveal">
            <p className="mb-4 text-[15px] text-muted">
              Soy un técnico-profesional confiable, flexible a los cambios, comprometido, con alto grado de responsabilidad y honradez, con formación ético-moral y en constante instrucción académica. Domino los paquetes informáticos y tengo facilidad de palabra para dirigirme en público, liderar equipos y trabajar bajo presión de forma proactiva.
            </p>
            <p className="mb-4 text-[15px] text-muted">
              Me especializo como <strong className="text-ink">Desarrollador Full Stack usando herramientas de Inteligencia Artificial</strong> para las áreas contable, personal, logística, ventas y compras, además de sistemas de apoyo a la gerencia en la toma de decisiones. También tengo experiencia en dibujo asistido por computadora con AutoCAD, programación y seguimiento de obras con MS Project y elaboración de partidas presupuestarias con S-10.
            </p>
            <p className="text-[15px] text-muted">
              Dispuesto a solucionar problemas de alta complejidad siguiendo un esquema de trabajo estructurado, cumpliendo cada tarea con responsabilidad para alcanzar las metas trazadas.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((item, index) => (
                <div key={item.title} tabIndex="0" className={`reveal group flex items-start gap-3 rounded-2xl border border-white/10 bg-surface p-4 transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 ${['delay-150', 'delay-300', 'delay-500', 'delay-700'][index % 4]}`}>
                  <span className="text-xl leading-tight">{item.icon}</span>
                  <div>
                    <strong className="block text-[13.5px] transition-colors duration-200 group-hover:text-blue-400">{item.title}</strong>
                    <small className="mt-0.5 block text-[11.5px] text-muted">{item.text}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal grid gap-[18px]">
            <div tabIndex="0" className="group rounded-2xl border border-white/10 bg-surface p-6 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 sm:p-7">
              <h3 className="mb-5 font-display text-[17px] font-bold transition-colors duration-200 group-hover:text-blue-400">Datos profesionales</h3>
              <ul className="grid gap-3.5">
                {personalInfo.map(([label, value]) => (
                  <li key={label} className="grid gap-0.5 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <span className="text-[11.5px] uppercase tracking-wider text-muted">{label}</span>
                    <strong className="text-[13.5px] font-semibold">{value}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <div tabIndex="0" className="group rounded-2xl border border-blue-500/30 bg-gradient-to-br from-brand/15 to-accent/[0.08] p-6 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 sm:p-7">
              <h3 className="mb-4 font-display text-[17px] font-bold transition-colors duration-200 group-hover:text-blue-400">Competencias</h3>
              <p className="mb-4 text-[13.5px] text-muted">
                Capacidad para organizarse, proactividad, relacionamiento a todo nivel y vocación de servicio.
              </p>
              <a href="./cv.html" className="cursor-pointer text-[13px] font-semibold text-accent transition-colors duration-200 hover:text-blue-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                Ver / imprimir CV <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
