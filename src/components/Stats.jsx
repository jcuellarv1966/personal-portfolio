import { useEffect, useRef, useState } from 'react';

const stats = [
  { target: 9, label: 'sistemas desarrollados', display: '09' },
  { target: 6, label: '+ instituciones donde dictó clases', display: '06' },
  { target: 8, label: '+ organizaciones trabajadas', display: '08' },
];

function Counter({ target, display }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const run = () => {
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      setValue(target);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.unobserve(node);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  const formattedValue = display && value === target ? display : value;

  return <strong ref={ref} className="block bg-gradient-to-r from-[#818cf8] to-accent bg-clip-text font-display text-[clamp(30px,4vw,40px)] leading-none text-transparent">{formattedValue}</strong>;
}

export default function Stats() {
  return (
    <section className="border-y border-white/10 bg-white/[0.015]" aria-label="Resumen profesional">
      <div className="container-x grid grid-cols-2 sm:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`reveal duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${['delay-150', 'delay-300', 'delay-500', 'delay-700'][index % 4]} px-4 py-8 text-center sm:py-9 ${
              index < 2 ? 'border-b border-white/10 sm:border-b-0' : ''
            } ${index % 2 === 0 ? 'border-r border-white/10 sm:border-r' : ''} ${index === 1 || index === 3 ? 'sm:border-r-0' : ''}`}
          >
            <Counter target={stat.target} display={stat.display} />
            <span className="mt-2 block text-[12.5px] text-muted">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
