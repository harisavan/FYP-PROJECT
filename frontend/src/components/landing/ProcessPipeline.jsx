const STEPS = [
  { step: 'STEP 01', who: 'Citizen', title: 'Capture', text: 'Take or upload a photo or short video of the hazard and choose its type: Pothole, Crack or Garbage.', badge: 'text-brand-magenta bg-brand-magenta/10 border-brand-magenta/20' },
  { step: 'STEP 02', who: 'System', title: 'Geofence Check', text: 'The coordinates are checked against the service-area polygon. Locations outside it get an Out of Range message.', badge: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
  { step: 'STEP 03', who: 'AI module', title: 'AI Detection', text: 'YOLOv8 and ByteTrack detect the hazard, merge duplicates and calculate a Low, Medium or High severity.', badge: 'text-brand-violet bg-brand-violet/10 border-brand-violet/20' },
  { step: 'STEP 04', who: 'Admin & Crew', title: 'Repair Dispatch', text: 'The Admin verifies and assigns a crew, who closes the task with photo proof. The citizen sees it Resolved.', badge: 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20' },
];

export default function ProcessPipeline() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#030307] py-24" aria-labelledby="pipeline-title">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-16 text-center">
          <h2 id="pipeline-title" className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
            Real-Time Resolution Pipeline
          </h2>
          <p className="mt-2 text-sm text-gray-400">From a citizen&rsquo;s photo to a completed repair in four stages.</p>
        </div>

        <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.step} className="relative rounded-xl border border-white/10 bg-black/40 p-6 backdrop-blur">
              <div className="mb-4 flex items-center justify-between">
                <span className={`rounded border px-2 py-0.5 font-mono text-xs ${s.badge}`}>{s.step}</span>
                <span className="font-mono text-xs text-gray-500">{s.who}</span>
              </div>
              <h3 className="mb-2 text-base font-bold text-white">{s.title}</h3>
              <p className="text-xs leading-relaxed text-gray-400">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}