import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { MY_REPORTS_DATA, RECENT_REPORTS } from '@/data/citizenMockData';
import {
  IconArrowBack,
  IconCheck,
  IconCheckCircle,
  IconInfo,
  IconMapPin,
  IconRadar,
  IconShieldCheck,
  IconUser,
} from '@/components/auth/AuthIcons';
import {
  IconAlertTriangle,
  IconClock,
  IconDownload,
  IconLayers,
  IconPlus,
  IconWrench,
} from '@/components/citizen/CitizenIcons';

const STAGE_ORDER = ['Reported', 'Verified', 'Scheduled', 'Resolved'];

function resolveReport(id) {
  const fromLedger = MY_REPORTS_DATA.find((r) => r.id.toLowerCase() === String(id).toLowerCase());
  if (fromLedger) {
    return {
      id: fromLedger.id,
      type: fromLedger.type,
      category:
        fromLedger.type === 'Pothole'
          ? 'Deep Road Pothole'
          : fromLedger.type === 'Crack'
            ? 'Transverse Road Crack'
            : fromLedger.type === 'Garbage'
              ? 'Bulk Waste & Debris'
              : 'Pavement Edge Break',
      location: `${fromLedger.location}, ${fromLedger.sector}, Islamabad`,
      coords: fromLedger.coords,
      severity: fromLedger.severity,
      confidence: fromLedger.confidence,
      status: fromLedger.status,
      statusNote: fromLedger.statusNote,
      date: fromLedger.date,
      time: fromLedger.time,
      summary: fromLedger.summary,
    };
  }

  const fromRecent = RECENT_REPORTS.find((r) => r.id.toLowerCase() === String(id).toLowerCase());
  if (fromRecent) {
    return {
      id: fromRecent.id,
      type: fromRecent.type.charAt(0).toUpperCase() + fromRecent.type.slice(1),
      category: fromRecent.title,
      location: fromRecent.location,
      coords: '33.6428° N, 72.9904° E',
      severity: fromRecent.severity,
      confidence: fromRecent.confidence,
      status: fromRecent.status,
      statusNote: fromRecent.footerNote,
      date: 'Oct 26',
      time: fromRecent.time,
      summary:
        'Calculated severity threshold surpasses CDA Category-A intervention criteria. Pothole rim reveals exposed aggregate and acute tire-shearing hazard for motorcyclists traversing towards the NUST interchange.',
    };
  }

  return {
    id: id || 'SPOT-9821',
    type: 'Pothole',
    category: 'Deep Road Pothole',
    location: 'Kashmir Highway near NUST Gate 2, Sector H-12, Islamabad',
    coords: '33.6428° N, 72.9904° E',
    severity: 'High',
    confidence: 96.2,
    status: 'Scheduled',
    statusNote: 'Assigned: CDA Crew #04',
    date: 'Oct 26',
    time: '10:42 AM',
    summary:
      'Calculated severity threshold surpasses CDA Category-A intervention criteria. Pothole rim reveals exposed aggregate and acute tire-shearing hazard for motorcyclists traversing towards the NUST interchange.',
  };
}

export default function ReportDetailPage() {
  const { id } = useParams();
  const report = useMemo(() => resolveReport(id), [id]);
  const [showMesh, setShowMesh] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [flagged, setFlagged] = useState(false);
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [noteInput, setNoteInput] = useState('');
  const [extraNotes, setExtraNotes] = useState([]);
  const [helplineOpen, setHelplineOpen] = useState(false);

  const activeStageIndex = Math.max(0, STAGE_ORDER.indexOf(report.status));

  const stages = [
    {
      step: '1. Reported',
      badge: 'Done',
      meta: `${report.date} • ${report.time}`,
      sub: 'Submitted by Citizen #4092',
      icon: IconCheck,
    },
    {
      step: '2. Verified',
      badge: 'YOLOv8',
      meta: `${report.date} • +6 min`,
      sub: 'Automated CV Consensus',
      icon: IconRadar,
    },
    {
      step: '3. Scheduled',
      badge: activeStageIndex === 2 ? 'ACTIVE' : activeStageIndex > 2 ? 'Done' : 'Pending',
      meta: activeStageIndex >= 2 ? 'Oct 26 • 11:15 AM' : 'Awaiting dispatch',
      sub: activeStageIndex >= 2 ? 'Assigned: CDA Crew #04' : 'In municipal triage queue',
      icon: IconWrench,
    },
    {
      step: '4. Resolved',
      badge: activeStageIndex === 3 ? 'CLOSED' : 'Pending',
      meta: activeStageIndex === 3 ? 'Verified & Sealed' : 'Target: Today 16:00 PKT',
      sub: activeStageIndex === 3 ? 'Proof photo approved' : 'Awaiting Site Sign-off',
      icon: IconCheckCircle,
    },
  ];

  const handleExportDossier = () => {
    const content = [
      `SPOT INCIDENT DOSSIER #${report.id}`,
      `Category: ${report.category}`,
      `Location: ${report.location}`,
      `Coordinates: ${report.coords}`,
      `Severity: ${report.severity}`,
      `AI Confidence: ${report.confidence}%`,
      `Status: ${report.status}`,
      `Summary: ${report.summary}`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dossier-${report.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setExtraNotes((prev) => [
      { id: Date.now(), text: noteInput.trim(), time: 'Just now' },
      ...prev,
    ]);
    setNoteInput('');
    setShowNoteForm(false);
  };

  const severityBadge =
    report.severity === 'High'
      ? { label: 'SEV 1 • HIGH RISK', className: 'border-red-500/40 bg-red-600/25 text-red-200' }
      : report.severity === 'Medium'
        ? { label: 'SEV 2 • MODERATE', className: 'border-amber-400/40 bg-amber-500/20 text-amber-200' }
        : { label: 'SEV 3 • LOW RISK', className: 'border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan' };

  return (
    <div className="dash-stagger flex flex-col gap-5">
      {/* Dossier header bar */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={ROUTES.MY_REPORTS}
            className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-medium text-[#d6d2e2] transition-colors hover:border-brand-cyan/40 hover:bg-white/[0.08] hover:text-white"
          >
            <IconArrowBack className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to My Reports</span>
          </Link>

          <span className="rounded-md border border-brand-violet/35 bg-brand-violet/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-violet-200">
            Live Telemetry
          </span>

          <h1 className="font-mono text-lg font-extrabold tracking-tight text-white sm:text-xl">
            DOSSIER #{report.id}
          </h1>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#9e99ae]">
            &bull; Sector H-12, ISB
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportDossier}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs font-semibold text-[#d8d4e5] transition-colors hover:border-brand-cyan/40 hover:text-white"
          >
            <IconDownload className="h-3.5 w-3.5 text-brand-cyan" />
            Export Dossier
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#b7b2c6]">
            <IconShieldCheck className="h-3.5 w-3.5 text-[#f3a8ff]" />
            SHA-256 Ledger
          </div>
        </div>
      </div>

      {/* 4-Stage Incident Lifecycle Pipeline */}
      <section className="dash-glass-card rounded-2xl p-5" aria-label="Incident lifecycle pipeline">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c9c4d8]">
            <IconLayers className="h-4 w-4 text-violet-300" />
            Incident Lifecycle Pipeline
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-brand-cyan">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-cyan motion-reduce:animate-none" />
            {report.status === 'Resolved' ? 'Repair Verified' : 'Active Crew Dispatched'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((st, idx) => {
            const Icon = st.icon;
            const isDone = idx < activeStageIndex;
            const isCurrent = idx === activeStageIndex;

            return (
              <div
                key={st.step}
                className={[
                  'relative overflow-hidden rounded-2xl border p-4 transition-all duration-300',
                  isCurrent
                    ? 'border-violet-300/45 bg-gradient-to-br from-brand-magenta/15 via-brand-violet/20 to-brand-cyan/10 shadow-[0_0_24px_-6px_rgba(139,115,255,0.45)]'
                    : isDone
                      ? 'border-brand-cyan/25 bg-brand-cyan/[0.05]'
                      : 'border-white/[0.06] bg-white/[0.02] opacity-70',
                ].join(' ')}
              >
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-brand-magenta via-brand-violet to-brand-cyan"
                  />
                )}

                <div className="flex items-center gap-3">
                  <span
                    className={[
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
                      isCurrent
                        ? 'bg-gradient-to-br from-[#d4caff] to-[#8b73ff] text-[#1a0a52] shadow-[0_0_16px_rgba(184,158,255,0.55)]'
                        : isDone
                          ? 'bg-brand-cyan/20 text-brand-cyan'
                          : 'bg-white/[0.06] text-[#8f8a9f]',
                    ].join(' ')}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-white">{st.step}</span>
                    <span
                      className={[
                        'rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider',
                        isCurrent
                          ? 'bg-brand-magenta text-white'
                          : isDone
                            ? 'bg-brand-cyan/20 text-brand-cyan'
                            : 'bg-white/[0.07] text-[#9e99ae]',
                      ].join(' ')}
                    >
                      {st.badge}
                    </span>
                  </div>
                </div>

                <div className="mt-3 font-mono text-[11px] text-[#c9c4d8]">{st.meta}</div>
                <div className={`mt-0.5 font-mono text-[10px] ${isCurrent ? 'text-brand-cyan' : 'text-[#8f8a9f]'}`}>
                  {st.sub}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main 2-column dossier body */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left column: Optical Sensor Feed + Model Quantitative Metrics */}
        <div className="flex flex-col gap-6 xl:col-span-8">
          {/* Optical Sensor Feed */}
          <section className="dash-glass-card overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] px-5 py-3.5">
              <span className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e7e4ef]">
                <span className="h-2 w-2 rounded-full bg-brand-magenta shadow-[0_0_8px_#E81CFF]" />
                Optical Sensor Feed &bull; Calibrated
              </span>
              <div className="flex items-center gap-3 font-mono text-[10px] text-brand-cyan">
                <span>3840×2160 RAW</span>
                <button
                  type="button"
                  onClick={() => setShowMesh((v) => !v)}
                  className={`rounded border px-2 py-0.5 transition ${
                    showMesh
                      ? 'border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan'
                      : 'border-white/10 bg-white/[0.04] text-[#b7b2c6]'
                  }`}
                >
                  {showMesh ? 'Mesh ON' : 'Mesh OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed((v) => !v)}
                  className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[#c9c4d8] transition hover:text-white"
                >
                  {zoomed ? '1×' : '1.2×'}
                </button>
              </div>
            </div>

            {/* Stylized high-contrast 3D wireframe optical sensor SVG */}
            <div className="relative aspect-[16/9] min-h-[290px] w-full overflow-hidden bg-[#14151c]">
              <svg
                viewBox="0 0 800 450"
                className={`h-full w-full transition-transform duration-500 ease-out ${zoomed ? 'scale-[1.18]' : 'scale-100'}`}
                aria-label="AI annotated road hazard optical feed"
              >
                <defs>
                  <linearGradient id="roadBg" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1c202c" />
                    <stop offset="30%" stopColor="#262833" />
                    <stop offset="100%" stopColor="#15161d" />
                  </linearGradient>
                  <radialGradient id="craterDepth" cx="46%" cy="55%" r="36%">
                    <stop offset="0%" stopColor="#09070d" />
                    <stop offset="62%" stopColor="#231c2e" />
                    <stop offset="100%" stopColor="rgba(35,28,46,0)" />
                  </radialGradient>
                  <linearGradient id="meshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E81CFF" />
                    <stop offset="50%" stopColor="#8b73ff" />
                    <stop offset="100%" stopColor="#18C8FF" />
                  </linearGradient>
                </defs>

                {/* Asphalt surface & horizon */}
                <rect width="800" height="450" fill="url(#roadBg)" />
                <rect width="800" height="92" fill="#181b25" />
                <path d="M0 92 L800 92" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                {/* Perspective road lanes */}
                <path d="M120 92 L-40 450 M680 92 L840 450 M400 92 L400 450" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
                {/* Road sign */}
                <rect x="0" y="18" width="235" height="46" rx="4" fill="#101826" stroke="rgba(255,255,255,0.18)" />
                <text x="16" y="47" fill="rgba(255,255,255,0.72)" fontSize="14" fontFamily="monospace">
                  Kashmir Hwy • ISB-H12
                </text>

                {/* Hazard cavity */}
                <ellipse cx="370" cy="245" rx="195" ry="96" fill="url(#craterDepth)" />
                <path
                  d="M175 245 Q235 152 382 162 Q528 172 565 248 Q518 334 368 338 Q226 332 175 245 Z"
                  fill="rgba(12,10,18,0.85)"
                  stroke="rgba(190,175,255,0.35)"
                  strokeWidth="2"
                />

                {/* Animated toggleable AI wireframe mesh & YOLO bounding box */}
                {showMesh && (
                  <g>
                    {/* Wireframe contour lines */}
                    {[0.92, 0.78, 0.62, 0.45, 0.28].map((scale, i) => (
                      <ellipse
                        key={scale}
                        cx="370"
                        cy="248"
                        rx={185 * scale}
                        ry={88 * scale}
                        fill="none"
                        stroke="url(#meshGrad)"
                        strokeWidth={i === 0 ? 1.8 : 1.1}
                        opacity={0.85 - i * 0.12}
                      />
                    ))}
                    {/* Vertical wireframe ribs */}
                    {[-140, -90, -40, 10, 60, 110, 150].map((dx) => (
                      <path
                        key={dx}
                        d={`M${370 + dx} 165 Q${370 + dx * 0.8} 248 ${370 + dx} 332`}
                        fill="none"
                        stroke="url(#meshGrad)"
                        strokeWidth="0.9"
                        opacity="0.55"
                      />
                    ))}
                    {/* YOLO bounding box */}
                    <rect
                      x="156"
                      y="138"
                      width="428"
                      height="218"
                      rx="4"
                      fill="none"
                      stroke="#E81CFF"
                      strokeWidth="2"
                      strokeDasharray="8 5"
                    />
                    {/* Corner anchor nodes */}
                    {[
                      [156, 138],
                      [584, 138],
                      [156, 356],
                      [584, 356],
                    ].map(([cx, cy]) => (
                      <rect key={`${cx}-${cy}`} x={cx - 5} y={cy - 5} width="10" height="10" fill="#E81CFF" rx="1.5" />
                    ))}
                    {/* Label tag */}
                    <rect x="200" y="114" width="230" height="24" rx="12" fill="#E81CFF" />
                    <text x="216" y="130" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="monospace">
                      {report.type.toUpperCase()} #01 • CONF: {report.confidence}%
                    </text>

                    {/* Surrounding crack callout */}
                    <rect x="112" y="302" width="248" height="26" rx="13" fill="#009cc9" />
                    <text x="128" y="319" fill="#04141b" fontSize="10" fontWeight="bold" fontFamily="monospace">
                      SURROUNDING SURFACE CRACK • 82.1%
                    </text>
                  </g>
                )}
              </svg>

              {/* Floating metrics bar at bottom-center */}
              <div className="absolute bottom-3 left-4 flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-black/80 px-3 py-1.5 font-mono text-[10px] backdrop-blur">
                <span className="text-[#c9c4d8]">
                  DEPTH: <strong className="text-white">~8.4cm</strong>
                </span>
                <span className="opacity-30">|</span>
                <span className="text-[#c9c4d8]">
                  VOL: <strong className="text-white">0.04m³</strong>
                </span>
                <span className="opacity-30">|</span>
                <span className="font-bold text-brand-cyan">SEV: {report.severity.toUpperCase()}</span>
              </div>

              {/* Floating YOLOv8X overlay card */}
              <div className="absolute bottom-3 right-3 hidden rounded-xl border border-white/10 bg-[#0b0c12]/90 px-3.5 py-2.5 font-mono text-[10px] shadow-xl backdrop-blur sm:block">
                <div className="flex items-center gap-1.5 font-bold text-brand-cyan">
                  <IconRadar className="h-3 w-3" />
                  YOLOV8X-ROADHAZARDS
                </div>
                <div className="mt-0.5 text-[#9e99ae]">ByteTRACK v2.1 &bull; Inference: 38ms &bull; CUDA FP16</div>
                <div className="mt-1 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-1">
                  <span className="text-[#8f8a9f]">Model Confidence</span>
                  <span className="font-bold text-emerald-300">{report.confidence}% High Precision</span>
                </div>
              </div>
            </div>

            {/* Capture metadata strip */}
            <div className="flex flex-col justify-between gap-2 border-t border-white/[0.06] bg-white/[0.015] px-5 py-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5 text-xs">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#c9c4d8]">
                  <IconUser className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-white">Captured via iPhone 15 Pro Max</div>
                  <div className="font-mono text-[10px] text-[#9e99ae]">
                    Auto-stabilized HDR &bull; 24mm f/1.78
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-300">
                <IconShieldCheck className="h-3.5 w-3.5" />
                SHA256: 9e2a...c01f (Verified)
              </span>
            </div>
          </section>

          {/* Model Quantitative Metrics */}
          <section className="dash-glass-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-bold text-white">
                <IconRadar className="h-[18px] w-[18px] text-violet-300" />
                Model Quantitative Metrics
              </h2>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] font-semibold text-[#c9c4d8]">
                Spatial Model v4.9
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">Depth Est.</div>
                <div className="mt-1.5 font-mono text-2xl font-extrabold text-[#f3a8ff]">8.4 cm</div>
                <div className="mt-1 font-mono text-[10px] text-red-300">Critical risk</div>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">Void Volume</div>
                <div className="mt-1.5 font-mono text-2xl font-extrabold text-brand-cyan">0.04 m³</div>
                <div className="mt-1 font-mono text-[10px] text-[#9e99ae]">~95kg bitumen</div>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">Impact Vector</div>
                <div className="mt-1.5 font-mono text-2xl font-extrabold text-violet-200">Lane 2</div>
                <div className="mt-1 font-mono text-[10px] text-[#9e99ae]">Fast-lane wheel path</div>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">Confidence</div>
                <div className="mt-1.5 font-mono text-2xl font-extrabold text-white">{report.confidence}%</div>
                <div className="mt-1 font-mono text-[10px] text-brand-cyan">AI Confirmed</div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5 text-xs leading-relaxed text-[#b7b2c6]">
              <IconInfo className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
              <p>{report.summary}</p>
            </div>

            {extraNotes.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-cyan">
                  Added Citizen Notes
                </div>
                {extraNotes.map((n) => (
                  <div key={n.id} className="auth-slide-down rounded-xl border border-brand-cyan/20 bg-brand-cyan/[0.06] px-3.5 py-2.5 text-xs text-white">
                    <p>{n.text}</p>
                    <span className="mt-1 block font-mono text-[10px] text-[#9e99ae]">{n.time}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right column: Incident Diagnostics + Active Dispatch Unit + Citizen Actions */}
        <aside className="flex flex-col gap-5 xl:col-span-4">
          {/* Incident Diagnostics */}
          <div className="dash-glass-card rounded-2xl p-5">
            <div className="flex items-start justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-bold text-white">
                <IconAlertTriangle className="h-4 w-4 text-[#f3a8ff]" />
                Incident Diagnostics
              </h2>
              <span className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${severityBadge.className}`}>
                {severityBadge.label}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 text-xs">
                <span className="text-[#9e99ae]">Hazard Category</span>
                <span className="font-semibold text-white">{report.category}</span>
              </div>

              <div className="rounded-xl border border-white/[0.05] bg-white/[0.03] p-3">
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">
                  Specific Location
                </div>
                <p className="mt-1 text-xs font-medium leading-relaxed text-white">{report.location}</p>
              </div>

              <div className="rounded-xl border border-white/[0.05] bg-white/[0.03] p-3">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">
                  <span>Geospatial Coordinates</span>
                  <span className="text-emerald-300">±1.2m Accuracy</span>
                </div>
                <div className="mt-1 font-mono text-xs font-bold text-brand-cyan">{report.coords}</div>
              </div>

              <div className="rounded-xl border border-white/[0.05] bg-white/[0.03] p-3">
                <div className="font-mono text-[9px] uppercase tracking-wider text-[#8f8a9f]">
                  Responsible Authority
                </div>
                <div className="mt-1 text-xs font-medium text-white">
                  CDA Directorate of Road Maintenance (Zone IV)
                </div>
              </div>
            </div>
          </div>

          {/* Active Dispatch Unit */}
          <div className="dash-glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-sm font-bold text-white">
                <IconWrench className="h-4 w-4 text-brand-cyan" />
                {report.status === 'Resolved' ? 'Completed Work Order' : 'Active Dispatch Unit'}
              </h2>
              <span className="font-mono text-[10px] text-[#8f8a9f]">WO-{report.id}</span>
            </div>

            <div className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white">
                  {report.statusNote || 'CDA Crew #04 (Rapid Repair)'}
                </span>
                <span
                  className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[9px] font-bold ${
                    report.status === 'Resolved'
                      ? 'border-emerald-400/35 bg-emerald-500/20 text-emerald-200'
                      : 'border-violet-300/30 bg-violet-500/20 text-violet-200'
                  }`}
                >
                  {report.status === 'Resolved' ? 'CLOSED' : report.status === 'Scheduled' ? 'ETA: 45 MINS' : 'QUEUED'}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#a9a4b8]">
                {report.status === 'Resolved'
                  ? 'Field operation completed, post-work geostamped verification logged, and sector clearance issued.'
                  : report.type === 'Garbage'
                    ? 'Operation: Debris clearance, hydraulic pickup, and storm drain sanitization sweep.'
                    : 'Operation: Hot-mix asphalt injection, leveling & vibratory roller compaction.'}
              </p>
              <div className="mt-2.5 flex items-center gap-2 font-mono text-[10px] text-brand-cyan">
                <IconClock className="h-3 w-3" />
                <span>
                  {report.status === 'Resolved'
                    ? 'Citizen audit verified • 5/5 rating'
                    : '2.3 km away • Vehicle ID: CDA-RR-884'}
                </span>
              </div>
            </div>

            {/* Mini route telemetry map */}
            <div className="relative mt-3 h-36 w-full overflow-hidden rounded-xl border border-white/10 bg-[#13161f]">
              <svg viewBox="0 0 320 144" className="h-full w-full" aria-hidden="true">
                <defs>
                  <pattern id="miniGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="320" height="144" fill="#171a24" />
                <rect width="320" height="144" fill="url(#miniGrid)" />
                {/* Route path */}
                <path
                  d="M64 106 Q116 98 156 76 T208 56"
                  fill="none"
                  stroke="#18C8FF"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                {/* Crew position */}
                <circle cx="64" cy="106" r="6" fill="#18C8FF" />
                {/* Crater target */}
                <circle cx="208" cy="56" r="14" fill="rgba(232,28,255,0.22)" />
                <circle cx="208" cy="56" r="6" fill="#E81CFF" />
              </svg>

              <span className="absolute left-3 top-2.5 rounded bg-black/80 px-2 py-0.5 font-mono text-[9px] font-bold text-brand-cyan">
                CREW #04 (EN ROUTE)
              </span>
              <span className="absolute right-8 top-8 rounded bg-brand-magenta px-2 py-0.5 font-mono text-[9px] font-bold text-white shadow">
                CRATER SPOT
              </span>
              <Link
                to={ROUTES.SERVICE_AREA_MAP}
                className="absolute bottom-2 right-2 rounded border border-brand-cyan/30 bg-black/80 px-2.5 py-1 font-mono text-[9px] font-semibold text-brand-cyan backdrop-blur hover:text-white"
              >
                Live Map →
              </Link>
            </div>
          </div>

          {/* Citizen Actions */}
          <div className="dash-glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-white">Citizen Actions</h2>
              <span className="font-mono text-[9px] text-[#8f8a9f]">Dossier Access: Public-Auth</span>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-3">
              <div>
                <div className="text-xs font-semibold text-white">Receive Live SMS Updates</div>
                <div className="font-mono text-[10px] text-[#9e99ae]">+92 300 ••••492 ({smsEnabled ? 'Active' : 'Paused'})</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={smsEnabled}
                onClick={() => setSmsEnabled((v) => !v)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  smsEnabled ? 'bg-[#8b73ff]' : 'bg-white/15'
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    smsEnabled ? 'translate-x-[22px]' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowNoteForm((v) => !v)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:border-brand-cyan/40 hover:bg-white/[0.1]"
            >
              <IconPlus className="h-3.5 w-3.5 text-brand-cyan" />
              <span>Add Note or Additional Photo</span>
            </button>

            {showNoteForm && (
              <form onSubmit={handleAddNote} className="auth-slide-down mt-3 space-y-2">
                <textarea
                  rows={2}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Share updated traffic or hazard condition..."
                  className="w-full rounded-xl border border-white/10 bg-[#121118] px-3 py-2 text-xs text-white placeholder:text-[#726d82] focus:border-brand-cyan/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-brand-cyan py-2 font-mono text-xs font-bold text-[#04141b] transition hover:brightness-110"
                >
                  Save Note to Dossier
                </button>
              </form>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[10px] text-[#9e99ae]">
              <button
                type="button"
                onClick={() => setFlagged((v) => !v)}
                className={`transition-colors hover:text-white ${flagged ? 'text-amber-300' : ''}`}
              >
                {flagged ? '✓ Flagged for Review' : 'Flag False Positive'}
              </button>
              <button
                type="button"
                onClick={() => setHelplineOpen((v) => !v)}
                className="transition-colors hover:text-brand-cyan"
              >
                CDA Dispatch Helpline
              </button>
            </div>

            {helplineOpen && (
              <div className="auth-slide-down mt-2.5 flex items-center gap-2 rounded-lg border border-brand-cyan/25 bg-brand-cyan/10 px-3 py-2 font-mono text-[10px] text-cyan-100">
                <IconMapPin className="h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                <span>CDA Emergency Control: 1819 / +92-51-9252365</span>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
