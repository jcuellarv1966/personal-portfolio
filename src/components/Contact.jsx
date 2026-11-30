import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import Icon from './Icon.jsx';
import { profile } from '../data.js';

const socials = [
  ['github', profile.github],
  ['whatsapp', `https://wa.me/${profile.whatsapp}`],
  ['youtube', profile.youtube],
  ['facebook', profile.facebook],
];

const labels = { github: 'GitHub', whatsapp: 'WhatsApp', youtube: 'YouTube', facebook: 'Facebook' };

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = [
      `Hola Jorge, soy ${form.name.trim()}.`,
      form.email.trim() ? `Mi correo: ${form.email.trim()}` : '',
      '',
      form.message.trim(),
    ].join('\n');
    window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contacto" className="bg-night-alt py-24 sm:py-[100px]">
      <div className="container-x">
        <SectionHeading
          label="06 / Contacto"
          title="Hablemos de"
          highlight="tu proyecto"
          subtitle="Escríbeme y respondo lo antes posible."
        />

        <div className="grid items-start gap-11 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[46px]">
          <div className="grid gap-3.5">
            <div tabIndex="0" className="reveal group flex delay-150 items-center gap-4 rounded-2xl border border-white/10 bg-surface px-5 py-4 transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-xl">📍</span>
              <div><h3 className="text-[13px] font-semibold text-muted transition-colors duration-200 group-hover:text-blue-400">Ubicación</h3><p className="text-sm font-medium">{profile.location}</p></div>
            </div>
            <div tabIndex="0" className="reveal group flex delay-300 items-center gap-4 rounded-2xl border border-white/10 bg-surface px-5 py-4 transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-xl">💬</span>
              <div><h3 className="text-[13px] font-semibold text-muted transition-colors duration-200 group-hover:text-blue-400">WhatsApp</h3><p className="text-sm font-medium"><a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" className="cursor-pointer transition-colors duration-200 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">+51 961 862 207</a></p></div>
            </div>
            <div tabIndex="0" className="reveal group flex delay-500 items-center gap-4 rounded-2xl border border-white/10 bg-surface px-5 py-4 transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-xl">📞</span>
              <div><h3 className="text-[13px] font-semibold text-muted transition-colors duration-200 group-hover:text-blue-400">Celular</h3><p className="text-sm font-medium"><a href={`tel:+${profile.phone}`} className="cursor-pointer transition-colors duration-200 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">+51 961 862 207</a></p></div>
            </div>
            <div tabIndex="0" className="reveal group flex delay-700 items-center gap-4 rounded-2xl border border-white/10 bg-surface px-5 py-4 transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-xl">✉️</span>
              <div><h3 className="text-[13px] font-semibold text-muted transition-colors duration-200 group-hover:text-blue-400">Correo</h3><p className="text-sm font-medium">Solicítalo al contactarme por WhatsApp</p></div>
            </div>

            <div className="mt-3 flex gap-2.5">
              {socials.map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={labels[name]}
                  title={labels[name]}
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl border border-white/15 text-muted transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-blue-500/50 hover:bg-blue-500/15 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Icon name={name} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="reveal group rounded-2xl border border-white/10 bg-surface p-7 transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus:outline-none focus-within:ring-2 focus-within:ring-blue-500 sm:p-8">
            <form onSubmit={handleSubmit}>
              <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-[12.5px] font-semibold text-[#c7d2e8]">Tu nombre</label>
                  <input id="name" type="text" required placeholder="¿Cómo te llamas?" value={form.name} onChange={update('name')} className="w-full rounded-xl border border-white/15 bg-white/[0.035] px-3.5 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-[3px] focus:ring-brand/20 placeholder:text-[#6f7d99]" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-[12.5px] font-semibold text-[#c7d2e8]">Tu correo (opcional)</label>
                  <input id="email" type="email" placeholder="tu@correo.com" value={form.email} onChange={update('email')} className="w-full rounded-xl border border-white/15 bg-white/[0.035] px-3.5 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-[3px] focus:ring-brand/20 placeholder:text-[#6f7d99]" />
                </div>
              </div>
              <div className="mb-5">
                <label htmlFor="message" className="mb-2 block text-[12.5px] font-semibold text-[#c7d2e8]">Mensaje</label>
                <textarea id="message" rows={5} required placeholder="Cuéntame en qué puedo ayudarte..." value={form.message} onChange={update('message')} className="w-full resize-y rounded-xl border border-white/15 bg-white/[0.035] px-3.5 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-[3px] focus:ring-brand/20 placeholder:text-[#6f7d99]" />
              </div>
              <button type="submit" className="btn btn-primary w-full cursor-pointer border-0">
                Enviar por WhatsApp <Icon name="arrow" className="h-[17px] w-[17px]" />
              </button>
              <p className="mt-3.5 text-center text-[11.5px] text-muted">El formulario abre WhatsApp con tu mensaje listo para enviar.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
