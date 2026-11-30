export default function SectionHeading({ label, title, highlight, subtitle }) {
  return (
    <div className="reveal mb-12 max-w-[660px] sm:mb-14">
      <span className="section-label">{label}</span>
      <h2 className="mt-3 font-display text-[clamp(30px,4vw,44px)] font-bold leading-tight">
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
      <p className="mt-3 text-[15px] text-muted">{subtitle}</p>
    </div>
  );
}
