export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080d19] px-0 py-12">
      <div className="container-x">
        <div className="grid gap-7 sm:grid-cols-2 sm:items-center">
          <div>
            <a href="#inicio" className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent font-display text-xs font-bold text-white">JECV</span>
              <span className="font-display text-[17px] font-bold">Jorge Cuellar<span className="text-accent">.</span></span>
            </a>
            <p className="mt-2.5 text-[13px] text-muted">Tecnología, experiencia y compromiso al servicio de tus proyectos.</p>
          </div>
          <nav className="flex flex-wrap gap-5 sm:justify-end" aria-label="Enlaces del pie de página">
            <a href="#sobre-mi" className="text-[13px] text-muted hover:text-accent">Sobre mí</a>
            <a href="#experiencia" className="text-[13px] text-muted hover:text-accent">Experiencia</a>
            <a href="#proyectos" className="text-[13px] text-muted hover:text-accent">Proyectos</a>
            <a href="./cv.html" className="text-[13px] text-muted hover:text-accent">Ver CV</a>
          </nav>
        </div>
        <p className="mt-7 border-t border-white/10 pt-5 text-center text-xs text-muted">
          © {new Date().getFullYear()} Jorge Eduardo Cuellar Velásquez · Nuevo Chimbote, Perú
        </p>
      </div>
    </footer>
  );
}
