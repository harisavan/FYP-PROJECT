import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { TASK_CHECKLISTS, getTaskById } from '@/data/crewMockData';
import HazardThumb from '@/components/citizen/HazardThumb';
import { IconArrowBack, IconCheck, IconCheckCircle, IconInfo } from '@/components/auth/AuthIcons';
import { IconCompass, IconTrash, IconUploadCloud } from '@/components/citizen/CitizenIcons';
import { SeverityPill, StatusPill } from '@/components/shared/SharedUi';

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp']; // FR-CRW-04 uses the same limits as report photos
const MAX_MB = 10;
const MAX_PHOTOS = 6;

const mapsUrl = (c) => `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`;
const sizeLabel = (bytes) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

export default function TaskDetailPage() {
  const { id } = useParams();
  const task = getTaskById(id);

  const [status, setStatus] = useState(task?.status ?? 'Assigned');
  const [photos, setPhotos] = useState([]);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState([]);
  const [checks, setChecks] = useState([]);
  const [done, setDone] = useState(false);
  const fileRef = useRef(null);
  const photosRef = useRef(photos);
  photosRef.current = photos;

  // free the preview URLs when the page closes
  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  if (!task) {
    return (
      <div className="dash-glass-card mx-auto max-w-xl rounded-2xl p-10 text-center">
        <h1 className="text-2xl font-bold text-white">Task not found</h1>
        <p className="mt-2 text-sm text-[#a9a4b8]">This work order is not assigned to your crew, or it no longer exists.</p>
        <Link to={ROUTES.CREW_TASKS} className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-white/[0.09]">
          <IconArrowBack className="h-3.5 w-3.5" /> Back to Assigned Tasks
        </Link>
      </div>
    );
  }

  const checklist = TASK_CHECKLISTS[task.type] ?? [];
  const isChecked = (i) => Boolean(checks[i]);
  const canComplete = photos.length >= 1 && !done;

  const addFiles = (fileList) => {
    const problems = [];
    const accepted = [];
    Array.from(fileList).forEach((file) => {
      if (!ALLOWED.includes(file.type)) problems.push(`${file.name}: only JPEG, PNG or WebP photos are accepted.`);
      else if (file.size > MAX_MB * 1024 * 1024) problems.push(`${file.name}: larger than ${MAX_MB} MB.`);
      else accepted.push({ id: `${file.name}-${file.size}-${Date.now()}-${accepted.length}`, file, url: URL.createObjectURL(file) });
    });
    const room = MAX_PHOTOS - photos.length;
    if (accepted.length > room) {
      accepted.slice(room).forEach((p) => URL.revokeObjectURL(p.url));
      problems.push(`You can attach at most ${MAX_PHOTOS} photos.`);
    }
    setPhotos((prev) => [...prev, ...accepted.slice(0, Math.max(room, 0))]);
    setErrors(problems);
    if (fileRef.current) fileRef.current.value = '';
  };

  const removePhoto = (pid) => {
    setPhotos((prev) => {
      const gone = prev.find((p) => p.id === pid);
      if (gone) URL.revokeObjectURL(gone.url);
      return prev.filter((p) => p.id !== pid);
    });
  };

  const complete = () => {
    if (!canComplete) return;
    // Real app: POST /api/crew/tasks/{id}/complete (multipart: photos + note)
    setDone(true);
    setStatus('Completed');
  };

  return (
    <div className="dash-stagger space-y-6">
      <Link to={ROUTES.CREW_TASKS} className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#b7b2c6] hover:text-white">
        <IconArrowBack className="h-3.5 w-3.5" /> Back to Assigned Tasks
      </Link>

      {/* Header */}
      <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold text-brand-cyan">{task.id}</span>
            <StatusPill status={status} />
            <SeverityPill level={task.severity} />
            <span className="font-mono text-[11px] text-[#8f8a9f]">Priority {task.priority}</span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{task.title}</h1>
          <p className="mt-1 text-sm text-[#a9a4b8]">
            Hazard {task.hazardId} &bull; {task.location} &bull; Due {task.due}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {status === 'Assigned' && !done && (
            <button
              type="button"
              onClick={() => setStatus('InProgress')}
              className="inline-flex items-center justify-center rounded-xl border border-brand-cyan/40 bg-brand-cyan/10 px-4 py-2.5 font-mono text-xs font-semibold text-brand-cyan hover:bg-brand-cyan/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
            >
              Start task
            </button>
          )}
          <a
            href={mapsUrl(task.coords)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60"
          >
            <IconCompass className="h-3.5 w-3.5" /> Navigate
          </a>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* ------------------------------------------------ left: hazard info */}
        <div className="space-y-6 lg:col-span-3">
          <section className="dash-glass-card rounded-2xl p-5 sm:p-6" aria-labelledby="hazard-info">
            <h2 id="hazard-info" className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
              Hazard information
            </h2>
            <div className="flex flex-col gap-5 sm:flex-row">
              <div className="origin-top-left scale-125 self-start sm:mb-6 sm:mr-4">
                <HazardThumb type={task.type} badge="YOLO" />
              </div>
              <dl className="grid flex-1 grid-cols-2 gap-3">
                {[
                  ['Type', task.type === 'pothole' ? 'Pothole' : 'Crack'],
                  ['Severity', task.severity],
                  ['Size', task.dimensions],
                  ['AI confidence', `${task.confidence}%`],
                  ['Merged reports', task.reportCount],
                  ['Coordinates', `${task.coords.lat.toFixed(4)}, ${task.coords.lng.toFixed(4)}`],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">{k}</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="dash-glass-card rounded-2xl p-5 sm:p-6" aria-labelledby="admin-note">
            <h2 id="admin-note" className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
              <IconInfo className="h-4 w-4 text-violet-300" /> Admin notes
            </h2>
            <p className="text-sm leading-relaxed text-[#d6d2e2]">{task.adminNote}</p>
            <p className="mt-3 font-mono text-[11px] text-[#8f8a9f]">
              Assigned by {task.assignedBy} &bull; {task.assignedAt}
            </p>
          </section>

          {/* Offline-safe location panel (replace with a Leaflet map later) */}
          <section className="dash-glass-card overflow-hidden rounded-2xl" aria-labelledby="loc-title">
            <div className="flex items-center justify-between gap-3 p-5 pb-3 sm:px-6">
              <h2 id="loc-title" className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
                Location
              </h2>
              <span className="font-mono text-[11px] text-[#8f8a9f]">{task.sector}</span>
            </div>
            <div className="relative h-56 bg-[#121118]">
              <svg viewBox="0 0 400 220" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <defs>
                  <pattern id="taskGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M28 0H0V28" fill="none" stroke="rgba(202,190,255,0.07)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="400" height="220" fill="url(#taskGrid)" />
                <path d="M-10 150 C 90 120, 160 140, 230 100 S 360 70, 420 40" fill="none" stroke="rgba(139,115,255,0.45)" strokeWidth="7" strokeLinecap="round" />
                <path d="M120 -10 C 140 60, 170 120, 160 230" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4" strokeLinecap="round" />
                <circle cx="205" cy="108" r="26" fill="rgba(24,200,255,0.10)" stroke="rgba(24,200,255,0.4)" />
                <circle cx="205" cy="108" r="7" fill="#18C8FF" />
              </svg>
              <div className="absolute bottom-3 left-4 rounded-lg bg-black/70 px-3 py-1.5 font-mono text-[11px] text-[#d6d2e2] backdrop-blur">
                {task.coords.lat.toFixed(4)}&deg; N, {task.coords.lng.toFixed(4)}&deg; E
              </div>
            </div>
          </section>
        </div>

        {/* ------------------------------------------------ right: checklist + proof */}
        <div className="space-y-6 lg:col-span-2">
          <section className="dash-glass-card rounded-2xl p-5 sm:p-6" aria-labelledby="check-title">
            <h2 id="check-title" className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
              Work checklist
            </h2>
            <p className="mb-4 text-xs text-[#8f8a9f]">For your own tracking. The task closes when you upload proof.</p>
            <ul className="space-y-2">
              {checklist.map((step, i) => (
                <li key={step}>
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-sm text-[#d6d2e2] hover:bg-white/[0.05]">
                    <input
                      type="checkbox"
                      checked={isChecked(i)}
                      onChange={() => setChecks((prev) => { const next = [...prev]; next[i] = !next[i]; return next; })}
                      className="h-4 w-4 rounded border-white/20 bg-transparent text-brand-violet focus:ring-brand-violet/40"
                    />
                    <span className={isChecked(i) ? 'text-[#8f8a9f] line-through' : ''}>{step}</span>
                  </label>
                </li>
              ))}
            </ul>
          </section>

          <section className="dash-glass-card rounded-2xl p-5 sm:p-6" aria-labelledby="proof-title">
            <h2 id="proof-title" className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
              Completion proof
            </h2>
            <p className="mb-4 text-xs text-[#8f8a9f]">
              At least one photo is required. JPEG, PNG or WebP, up to {MAX_MB} MB each (max {MAX_PHOTOS}).
            </p>

            {done ? (
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-5 text-center" role="status">
                <IconCheckCircle className="mx-auto h-9 w-9 text-emerald-300" />
                <p className="mt-3 text-base font-bold text-white">Task completed</p>
                <p className="mt-1 text-sm text-emerald-100/80">
                  {photos.length} photo{photos.length > 1 ? 's' : ''} uploaded. Hazard {task.hazardId} is now Resolved and the reporter has been notified.
                </p>
                <Link to={ROUTES.CREW_COMPLETED} className="mt-4 inline-flex items-center rounded-xl border border-white/[0.12] bg-white/[0.05] px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-white/[0.1]">
                  View completed tasks
                </Link>
              </div>
            ) : (
              <>
                <input
                  ref={fileRef}
                  id="proof-input"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="sr-only"
                  onChange={(e) => addFiles(e.target.files)}
                />
                <label
                  htmlFor="proof-input"
                  className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[0.02] px-4 py-8 text-center transition-colors hover:border-brand-cyan/50 hover:bg-brand-cyan/[0.04] focus-within:ring-2 focus-within:ring-brand-cyan/50"
                >
                  <IconUploadCloud className="h-7 w-7 text-brand-cyan" />
                  <span className="text-sm font-semibold text-white">Take or choose photos</span>
                  <span className="font-mono text-[11px] text-[#8f8a9f]">Photo of the finished repair</span>
                </label>

                {errors.length > 0 && (
                  <ul className="mt-3 space-y-1 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200" role="alert">
                    {errors.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                )}

                {photos.length > 0 && (
                  <ul className="mt-4 grid grid-cols-3 gap-3">
                    {photos.map((p) => (
                      <li key={p.id} className="group relative overflow-hidden rounded-xl border border-white/10">
                        <img src={p.url} alt={`Proof ${p.file.name}`} className="h-24 w-full object-cover" />
                        <span className="absolute inset-x-0 bottom-0 bg-black/70 px-2 py-1 font-mono text-[9px] text-[#d6d2e2]">{sizeLabel(p.file.size)}</span>
                        <button
                          type="button"
                          onClick={() => removePhoto(p.id)}
                          aria-label={`Remove ${p.file.name}`}
                          className="absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-red-300 hover:bg-red-500/30"
                        >
                          <IconTrash className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <label htmlFor="proof-note" className="mb-1.5 mt-5 block font-mono text-[11px] font-medium uppercase tracking-wider text-[#c9c4d8]">
                  Note (optional)
                </label>
                <textarea
                  id="proof-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Material used, time on site, anything the Admin should know"
                  className="w-full rounded-xl border border-white/[0.06] bg-[#1d1c22]/85 px-4 py-3 text-sm text-[#e7e4ef] placeholder:text-[#6f6b7d] focus:border-brand-cyan/60 focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
                />

                <button
                  type="button"
                  onClick={complete}
                  disabled={!canComplete}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-hero-cta px-5 py-3 font-mono text-sm font-semibold text-white btn-hero-glow transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                >
                  <IconCheck className="h-4 w-4" /> Mark complete
                </button>
                {photos.length === 0 && <p className="mt-2 text-center text-[11px] text-[#8f8a9f]">Upload at least one photo to enable this button.</p>}
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}