const FEATURES = [
  {
    title: 'Photo & Video Capture',
    text: 'Take or upload a photo or a short video (up to 30 seconds). The location comes from your device GPS, or from a pin you place on the map.',
    footLeft: 'Auto-GPS',
    footRight: 'Manual pin fallback',
    color: 'text-brand-magenta',
    glow: 'bg-brand-magenta/10 group-hover:bg-brand-magenta/20',
    iconHover: 'group-hover:border-brand-magenta/50',
    extra: '',
    icon: (
      <>
        <path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </>
    ),
  },
  {
    title: 'AI Detection + Severity',
    text: 'YOLOv8 and ByteTrack find potholes, cracks and garbage, count each hazard once, and rate it Low, Medium or High so the worst ones are fixed first.',
    footLeft: 'Pothole · Crack · Garbage',
    footRight: 'Low · Medium · High',
    color: 'text-brand-violet',
    glow: 'bg-brand-violet/15 group-hover:bg-brand-violet/30',
    iconHover: 'group-hover:border-brand-violet/50',
    extra: 'border-violet-500/20',
    icon: <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
  },
  {
    title: 'Geofence + Repair Dispatch',
    text: 'Every report is checked against the service-area polygon. Admins verify it, then assign a Repair or Sanitation crew that closes the task with photo proof.',
    footLeft: 'Out-of-Range guard',
    footRight: 'Crew-type matching',
    color: 'text-brand-cyan',
    glow: 'bg-brand-cyan/10 group-hover:bg-brand-cyan/20',
    iconHover: 'group-hover:border-brand-cyan/50',
    extra: '',
    icon: <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />,
  },
];

export default function FeatureCards() {
  return (
    <section id="features" className="relative z-20 scroll-mt-24 py-28" aria-labelledby="features-title">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-950/20 px-3 py-1 font-mono text-xs uppercase tracking-wider text-violet-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400 motion-reduce:animate-none" />
            Intelligent Hazard Management
          </div>
          <h2 id="features-title" className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Autonomous Infrastructure Diagnostics
          </h2>
          <p className="mt-3 max-w-xl text-sm text-gray-400 md:text-base">
            Built for municipal teams and residents who want faster, fairer and verifiable road and cleanliness maintenance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {FEATURES.map((f) => (
            <article key={f.title} className={`glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-8 ${f.extra}`}>
              <div className={`absolute -right-12 -top-12 h-32 w-32 rounded-full blur-2xl transition ${f.glow}`} />
              <div>
                <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] transition ${f.iconHover}`}>
                  <svg className={`h-6 w-6 ${f.color}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                    {f.icon}
                  </svg>
                </div>
                <h3 className="mb-2 text-xl font-bold tracking-tight text-white">{f.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{f.text}</p>
              </div>
              <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4 font-mono text-xs text-gray-400">
                <span>{f.footLeft}</span>
                <span className={f.color}>{f.footRight}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}