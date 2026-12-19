const CLASSES = [
  { name: 'Pothole', chip: 'border-red-500/30 bg-red-500/10 text-red-300' },
  { name: 'Crack', chip: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
  { name: 'Garbage', chip: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#030307] py-24" aria-labelledby="about-title">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <h2 id="about-title" className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
          About SPOT
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-gray-400 md:text-base">
          SPOT (Smart Pothole &amp; Obstacle Tracker) is a final year project in Software Engineering. It replaces unstructured photo reports with a verified,
          prioritised and trackable workflow: one detector for three hazard types, a geofence that blocks out-of-area reports, and a work order for every
          verified hazard.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {CLASSES.map((c) => (
            <span key={c.name} className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider ${c.chip}`}>
              {c.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}