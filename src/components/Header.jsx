import { useEffect, useState } from 'react';

const links = [
  ['inicio', 'Inicio'],
  ['sobre-mi', 'Sobre mí'],
  ['habilidades', 'Habilidades'],
  ['experiencia', 'Experiencia'],
  ['proyectos', 'Proyectos'],
  ['educacion', 'Educación'],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('inicio');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const offset = window.scrollY + 140;
      let current = 'inicio';
      links.forEach(([id]) => {
        const section = document.getElementById(id);
        if (section && offset >= section.offsetTop) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-night/75 backdrop-blur-xl transition-shadow ${
        scrolled ? 'shadow-[0_8px_30px_rgba(0,0,0,0.3)]' : ''
      }`}
    >
      <nav className="container-x flex min-h-[74px] items-center justify-between gap-6" aria-label="Navegación principal">
        <a href="#inicio" className="flex shrink-0 items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent font-display text-xs font-bold tracking-wide text-white shadow-[0_6px_18px_rgba(99,102,241,0.35)]">
            JECV
          </span>
          <span className="font-display text-[17px] font-bold">
            Jorge Cuellar<span className="text-accent">.</span>
          </span>
        </a>

        <button
          type="button"
          className="flex flex-col gap-[5px] p-2.5 lg:hidden"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={`h-0.5 w-6 rounded bg-ink transition-transform ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`h-0.5 w-6 rounded bg-ink transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-6 rounded bg-ink transition-transform ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>

        <ul
          className={`${
            menuOpen
              ? 'max-h-[520px] border-b border-white/10 opacity-100'
              : 'max-h-0 opacity-0 lg:max-h-none lg:opacity-100'
          } absolute inset-x-0 top-[74px] flex flex-col items-stretch gap-1 overflow-hidden bg-night/95 px-5 pb-5 pt-3 transition-all duration-300 lg:static lg:flex lg:flex-row lg:items-center lg:gap-1 lg:overflow-visible lg:bg-transparent lg:p-0`}
        >
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`relative block rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors hover:bg-white/5 hover:text-ink ${
                  active === id ? 'text-ink' : 'text-muted'
                }`}
              >
                {label}
                {active === id && <span className="absolute bottom-0.5 left-3 right-3 hidden h-0.5 rounded bg-gradient-to-r from-brand to-accent lg:block" />}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              onClick={() => setMenuOpen(false)}
              className={`mt-2 block rounded-lg bg-gradient-to-r from-brand to-accent px-4 py-2.5 text-center text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 lg:ml-2 lg:mt-0 ${active === 'contacto' ? 'opacity-90' : ''}`}
            >
              Contacto
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
