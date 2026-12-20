import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { INITIAL_UPLOADED_ASSETS } from '@/data/citizenMockData';
import HazardThumb from '@/components/citizen/HazardThumb';
import {
  IconBolt,
  IconCheckCircle,
  IconClose,
  IconMapPin,
  IconRadar,
  IconShieldCheck,
  IconSpinner,
  IconTarget,
} from '@/components/auth/AuthIcons';
import {
  IconAlertTriangle,
  IconCameraPlus,
  IconCompass,
  IconCrack,
  IconEdgeBreak,
  IconLayers,
  IconTrash,
  IconUploadCloud,
} from '@/components/citizen/CitizenIcons';

const DEFECT_TYPES = [
  { id: 'Pothole', label: 'Pothole', icon: IconTarget },
  { id: 'Crack', label: 'Crack', icon: IconCrack },
  { id: 'Edge Break', label: 'Edge Break', icon: IconEdgeBreak },
  { id: 'Garbage Pile', label: 'Garbage Pile', icon: IconTrash },
];

const SEVERITIES = [
  { id: 'Low', activeClass: 'bg-brand-cyan text-[#04141b] shadow-[0_0_16px_rgba(24,200,255,0.45)]' },
  { id: 'Medium', activeClass: 'bg-amber-400 text-[#1d1400] shadow-[0_0_16px_rgba(251,191,36,0.45)]' },
  { id: 'High', activeClass: 'bg-brand-magenta text-white shadow-[0_0_18px_rgba(232,28,255,0.5)]' },
  { id: 'Urgent', activeClass: 'bg-red-500 text-white shadow-[0_0_18px_rgba(239,68,68,0.5)]' },
];

// Polygon bounds in percentage space for the interactive Sector H-12 map viewport
function isInsideServiceZone(xPct, yPct) {
  return xPct >= 18 && xPct <= 84 && yPct >= 18 && yPct <= 80;
}

function pctToCoords(xPct, yPct) {
  const lat = (33.662 - (yPct / 100) * 0.042).toFixed(4);
  const lon = (72.955 + (xPct / 100) * 0.068).toFixed(4);
  return { lat, lon };
}

export default function ReportHazardPage() {
  const fileInputRef = useRef(null);
  const [assets, setAssets] = useState(INITIAL_UPLOADED_ASSETS);
  const [isDragging, setIsDragging] = useState(false);
  const [defectType, setDefectType] = useState('Pothole');
  const [severity, setSeverity] = useState('High');
  const [notes, setNotes] = useState('');
  const [pin, setPin] = useState({ x: 52, y: 50 }); // Starts inside Sector H-12
  const [isLocating, setIsLocating] = useState(false);
  const [submitState, setSubmitState] = useState('idle'); // idle | analyzing | submitted
  const [advisoryMode, setAdvisoryMode] = useState(false);

  const inZone = isInsideServiceZone(pin.x, pin.y);
  const { lat, lon } = pctToCoords(pin.x, pin.y);

  const addFiles = (fileList) => {
    const incoming = Array.from(fileList || []).slice(0, 4).map((file, idx) => {
      const isVideo = file.type.startsWith('video/');
      return {
        id: `upload-${Date.now()}-${idx}`,
        name: file.name,
        meta: `${(file.size / (1024 * 1024)).toFixed(1)} MB • ${isVideo ? 'Video Ready' : 'GPS Parsed'}`,
        badge: isVideo ? 'QUEUED' : '97% CONF',
        badgeClass: isVideo ? 'bg-[#8b73ff] text-white' : 'bg-brand-cyan text-[#04141b]',
        kind: isVideo ? 'video' : defectType.toLowerCase(),
        previewUrl: !isVideo ? URL.createObjectURL(file) : null,
      };
    });
    if (incoming.length) {
      setAssets((prev) => [...prev, ...incoming]);
      setSubmitState('idle');
    }
  };

  const removeAsset = (id) => {
    setAssets((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(96, Math.max(4, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(94, Math.max(6, ((e.clientY - rect.top) / rect.height) * 100));
    setPin({ x, y });
    setAdvisoryMode(false);
  };

  const handleSwitchToServiceArea = () => {
    setPin({ x: 52, y: 50 });
    setAdvisoryMode(false);
  };

  const handleSimulateOutOfRange = () => {
    setPin({ x: 90, y: 88 });
    setAdvisoryMode(false);
  };

  const handleAutoDetect = () => {
    setIsLocating(true);
    setTimeout(() => {
      setPin({ x: 51.5, y: 46 });
      setIsLocating(false);
      setAdvisoryMode(false);
    }, 650);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (assets.length === 0) return;
    setSubmitState('analyzing');
    setTimeout(() => {
      setSubmitState('submitted');
    }, 1250);
  };

  const resetDraft = () => {
    setAssets(INITIAL_UPLOADED_ASSETS);
    setDefectType('Pothole');
    setSeverity('High');
    setNotes('');
    setPin({ x: 52, y: 50 });
    setAdvisoryMode(false);
    setSubmitState('idle');
  };

  return (
    <form onSubmit={handleSubmit} className="dash-stagger flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-cyan">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-cyan motion-reduce:animate-none" />
            Pipeline v2.4 &bull; Node ISB-CDA-4092
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Report an Infrastructure Hazard
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#a9a4b8]">
            Upload visual evidence. Our YOLOv8 + ByteTRACK pipeline will evaluate dimensions, severity, and geofence validity instantly.
          </p>
        </div>

        <button
          type="button"
          onClick={inZone ? handleSimulateOutOfRange : handleSwitchToServiceArea}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#c9c4d8] transition-colors hover:border-brand-cyan/40 hover:text-white"
        >
          <IconCompass className="h-3.5 w-3.5 text-brand-cyan" />
          {inZone ? 'Preview Out-of-Range Alert' : 'Return to Sector H-12'}
        </button>
      </div>

      {/* Geofence Out-of-Range Alert Banner (matches prototype!) */}
      {!inZone && (
        <section
          role="alert"
          className="auth-slide-down relative overflow-hidden rounded-2xl border border-red-500/40 bg-gradient-to-r from-[#3a121b]/95 via-[#2c1118]/95 to-[#201016]/95 p-5 shadow-[0_12px_36px_-12px_rgba(239,68,68,0.45)]"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-300/20 text-red-200 ring-1 ring-red-400/40">
                <IconAlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-white">Out of Range</h2>
                  <span className="rounded bg-red-500/25 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-red-200">
                    Geofence Mismatch
                  </span>
                </div>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-red-100/85">
                  This location is outside our supported service area. Current coordinates{' '}
                  <span className="font-mono font-semibold text-white">
                    [{lat}° N, {lon}° E — Rawalpindi Boundary]
                  </span>{' '}
                  fall outside Capital Development Authority (CDA) Sector H-12 to F-11 Geofence. Municipal dispatch cannot be automated for this zone.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
              <button
                type="button"
                onClick={handleSwitchToServiceArea}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 font-mono text-xs font-semibold text-brand-cyan transition-colors hover:bg-white/[0.14] hover:text-white"
              >
                <IconTarget className="h-3.5 w-3.5" />
                Switch to Active Service Area
              </button>
              <button
                type="button"
                onClick={() => setAdvisoryMode(true)}
                className={`rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                  advisoryMode
                    ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                    : 'border-red-400/30 bg-red-500/15 text-red-100 hover:bg-red-500/25'
                }`}
              >
                {advisoryMode ? 'Advisory Enabled' : 'Submit as Advisory Data'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Main 2-column grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left column: Step 01 + Step 02 */}
        <div className="flex flex-col gap-6 xl:col-span-7">
          {/* Step 01: Visual Evidence Ingestion */}
          <section className="dash-glass-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-bold text-white">
                <IconCameraPlus className="h-[18px] w-[18px] text-violet-300" />
                Visual Evidence Ingestion
              </h2>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8f8a9f]">
                Step 01 / 03
              </span>
            </div>

            {/* Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                addFiles(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className={[
                'mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-8 text-center transition-all duration-200',
                isDragging
                  ? 'border-brand-cyan bg-brand-cyan/10 scale-[1.01]'
                  : 'border-white/15 bg-black/30 hover:border-violet-400/50 hover:bg-white/[0.03]',
              ].join(' ')}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,video/mp4,video/webm"
                className="sr-only"
                onChange={(e) => addFiles(e.target.files)}
              />
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-violet-200 shadow-inner">
                <IconUploadCloud className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-medium text-[#e7e4ef]">
                Drag &amp; drop dashcam footage, smartphone photos, or{' '}
                <span className="font-semibold text-brand-cyan underline underline-offset-2">browse</span>
              </p>
              <p className="mt-1 max-w-md text-xs text-[#9590a6]">
                Supports JPG, PNG, MP4 up to 50MB. Auto-extracts EXIF GPS metadata &amp; optical telemetry.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 font-mono text-[10px] text-[#9e99ae]">
                <span className="flex items-center gap-1">
                  <IconRadar className="h-3 w-3 text-brand-cyan" /> YOLOv8 Pre-Check
                </span>
                <span className="flex items-center gap-1">
                  <IconLayers className="h-3 w-3 text-brand-magenta" /> EXIF Parity
                </span>
                <span className="flex items-center gap-1">
                  <IconShieldCheck className="h-3 w-3 text-violet-300" /> Tamper Scanned
                </span>
              </div>
            </div>

            {/* Uploaded asset cards */}
            {assets.length > 0 && (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {assets.map((asset) => (
                  <div
                    key={asset.id}
                    className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#14131a] p-3 transition-all hover:border-brand-cyan/35"
                  >
                    <button
                      type="button"
                      onClick={() => removeAsset(asset.id)}
                      aria-label={`Remove ${asset.name}`}
                      className="absolute right-2 top-2 z-10 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/75 text-[#c9c4d8] opacity-80 transition hover:bg-red-500 hover:text-white group-hover:opacity-100"
                    >
                      <IconClose className="h-3 w-3" />
                    </button>

                    <div className="flex items-center gap-3">
                      {asset.previewUrl ? (
                        <img
                          src={asset.previewUrl}
                          alt={asset.name}
                          className="h-14 w-20 shrink-0 rounded-lg border border-white/10 object-cover"
                        />
                      ) : (
                        <HazardThumb type={asset.kind} badge={asset.kind === 'video' ? 'MP4' : 'AI'} size="sm" />
                      )}

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-mono text-xs font-semibold text-white">
                          {asset.name}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[10px] text-[#9e99ae]">
                          {asset.meta}
                        </p>
                        <span
                          className={`mt-1.5 inline-block rounded px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${asset.badgeClass}`}
                        >
                          {asset.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Step 02: Hazard Classification */}
          <section className="dash-glass-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-bold text-white">
                <IconLayers className="h-[18px] w-[18px] text-[#f3a8ff]" />
                Hazard Classification
              </h2>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8f8a9f]">
                Step 02 / 03
              </span>
            </div>

            <div className="mt-5 space-y-5">
              {/* Defect type pills */}
              <div>
                <div className="mb-2.5 text-xs font-medium text-[#b7b2c6]">Classified Defect Type</div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {DEFECT_TYPES.map((item) => {
                    const Icon = item.icon;
                    const active = defectType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setDefectType(item.id)}
                        className={[
                          'flex items-center justify-center gap-2 rounded-full border px-3 py-2.5 font-mono text-xs font-semibold transition-all duration-200',
                          active
                            ? 'border-violet-300 bg-[#d4caff] text-[#1a0a52] shadow-[0_0_20px_rgba(202,190,255,0.4)]'
                            : 'border-white/[0.08] bg-white/[0.04] text-[#c9c4d8] hover:border-white/20 hover:bg-white/[0.08] hover:text-white',
                        ].join(' ')}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Severity estimate */}
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#b7b2c6]">Severity Estimate (Citizen Assessment)</span>
                  <span className="font-mono text-[10px] text-[#8f8a9f]">Optional &bull; Calibrates Priority</span>
                </div>
                <div className="grid grid-cols-4 gap-2 rounded-full border border-white/[0.06] bg-black/40 p-1">
                  {SEVERITIES.map((sev) => {
                    const active = severity === sev.id;
                    return (
                      <button
                        key={sev.id}
                        type="button"
                        onClick={() => setSeverity(sev.id)}
                        className={[
                          'rounded-full py-2 font-mono text-xs font-semibold transition-all duration-200',
                          active ? sev.activeClass : 'text-[#9e99ae] hover:bg-white/[0.05] hover:text-white',
                        ].join(' ')}
                      >
                        {sev.id}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contextual notes */}
              <div>
                <label htmlFor="hazard-notes" className="mb-2 block text-xs font-medium text-[#b7b2c6]">
                  Contextual Notes &amp; Proximity Landmark
                </label>
                <textarea
                  id="hazard-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Deep pothole right in front of NUST Gate 2 lane 2, causing traffic slowdown and tire rim damage."
                  className="w-full rounded-xl border border-white/[0.08] bg-[#14131a]/90 px-4 py-3 text-sm text-[#e7e4ef] placeholder:text-[#6f6b7d] transition-all focus:border-brand-cyan/60 focus:bg-[#191822] focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Right column: Step 03 Spatial Geolocation */}
        <section className="dash-glass-card flex flex-col rounded-2xl p-5 sm:p-6 xl:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-white">
              <IconCompass className="h-[18px] w-[18px] text-brand-cyan" />
              Spatial Geolocation
            </h2>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8f8a9f]">
              Step 03 / 03
            </span>
          </div>

          <button
            type="button"
            onClick={handleAutoDetect}
            disabled={isLocating}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 font-mono text-xs font-semibold text-white transition-all hover:border-brand-cyan/40 hover:bg-white/[0.1]"
          >
            {isLocating ? (
              <>
                <IconSpinner className="h-4 w-4 text-brand-cyan" />
                <span>Locking GPS Coordinates...</span>
              </>
            ) : (
              <>
                <IconTarget className="h-4 w-4 text-brand-cyan" />
                <span>Auto-Detect GPS Telemetry</span>
              </>
            )}
          </button>

          {/* Coordinates summary */}
          <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-[#9e99ae]">Target Coordinates</span>
              <span className="font-semibold text-brand-cyan">WGS84 High Precision</span>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 font-mono text-sm font-bold text-white">
              <IconMapPin className={`h-4 w-4 ${inZone ? 'text-brand-cyan' : 'text-red-400'}`} />
              <span>
                {lat}° N, {lon}° E
              </span>
            </div>
            <p className="mt-1 text-xs text-[#9e99ae]">
              {inZone
                ? 'Sector H-12, Islamabad Federal Capital Territory'
                : 'Outside CDA Service Area (Rawalpindi Boundary)'}
            </p>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#b7b2c6]">
                <span
                  className={`h-2 w-2 rounded-full ${inZone ? 'bg-brand-cyan shadow-[0_0_6px_#18C8FF]' : 'bg-red-400 shadow-[0_0_6px_#f87171]'}`}
                />
                Geofence Status
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[9px] font-semibold ${
                  inZone
                    ? 'border border-brand-cyan/30 bg-brand-cyan/15 text-brand-cyan'
                    : 'border border-red-400/30 bg-red-500/15 text-red-200'
                }`}
              >
                {inZone ? 'Verified inside Sector H-12' : 'Out of Active Polygon'}
              </span>
            </div>
          </div>

          {/* Interactive cyber map viewport */}
          <div className="mt-4 flex flex-1 flex-col">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
              <span className="uppercase tracking-wider text-[#9e99ae]">Geographic Mesh Viewport</span>
              <span className="text-[#f3a8ff]">CDA Cadastral Overlay</span>
            </div>

            <div
              onClick={handleMapClick}
              role="button"
              tabIndex={0}
              aria-label="Interactive Sector H-12 service area map — click to reposition pin"
              className="relative min-h-[290px] w-full flex-1 cursor-crosshair overflow-hidden rounded-xl border border-white/10 bg-[#14161f]"
            >
              <svg viewBox="0 0 400 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
                {/* Base terrain & roads */}
                <defs>
                  <pattern id="mapGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.7" />
                  </pattern>
                </defs>
                <rect width="400" height="320" fill="#181b25" />
                <rect width="400" height="320" fill="url(#mapGrid)" />

                {/* Arterial roads */}
                <path d="M0 245 Q140 205 280 140 T400 80" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="6" />
                <path d="M0 110 L180 165 L400 220" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3.5" />
                <path d="M120 0 L190 320" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
                <path d="M275 0 L240 320" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />

                {/* Sector Labels */}
                <text x="58" y="42" fill="rgba(255,255,255,0.28)" fontSize="10" fontFamily="monospace">E-11</text>
                <text x="155" y="48" fill="rgba(255,255,255,0.28)" fontSize="10" fontFamily="monospace">F-11</text>
                <text x="278" y="68" fill="rgba(255,255,255,0.28)" fontSize="10" fontFamily="monospace">G-11</text>
                <text x="210" y="130" fill="rgba(24,200,255,0.45)" fontSize="13" fontWeight="bold" fontFamily="monospace">
                  SECTOR H-12
                </text>
                <text x="155" y="195" fill="rgba(255,255,255,0.28)" fontSize="9" fontFamily="monospace">
                  NUST Campus
                </text>
                <text x="315" y="292" fill="rgba(248,113,113,0.55)" fontSize="9" fontFamily="monospace">
                  Rawalpindi
                </text>

                {/* Active CDA Service Area Polygon */}
                <rect
                  x="72"
                  y="58"
                  width="264"
                  height="198"
                  rx="8"
                  fill={inZone ? 'rgba(139,115,255,0.14)' : 'rgba(239,68,68,0.08)'}
                  stroke={inZone ? '#cabeff' : '#f87171'}
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />
              </svg>

              {/* Corner badge */}
              <span className="absolute right-2.5 top-2.5 rounded border border-white/15 bg-black/75 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur">
                CDA Zone-4
              </span>

              {/* Draggable/Clickable pin marker */}
              <div
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              >
                <span
                  className={`absolute -inset-3 animate-ping rounded-full opacity-55 motion-reduce:animate-none ${
                    inZone ? 'bg-brand-cyan' : 'bg-red-400'
                  }`}
                />
                <div
                  className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-lg ${
                    inZone ? 'bg-brand-cyan text-[#04141b]' : 'bg-red-500 text-white'
                  }`}
                >
                  <IconMapPin className="h-3.5 w-3.5" />
                </div>
                <div className="mt-1.5 whitespace-nowrap rounded bg-black/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-white shadow">
                  {lat}, {lon}
                </div>
              </div>

              {/* Bottom zoom metadata */}
              <div className="absolute bottom-2.5 left-2.5 flex items-center gap-2 rounded bg-black/75 px-2.5 py-1 font-mono text-[9px] text-[#c9c4d8] backdrop-blur">
                <span>Zoom: 17.4x</span>
                <span className="opacity-40">|</span>
                <span>HDOP: 0.82</span>
              </div>
            </div>

            <p className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] text-[#8f8a9f]">
              <IconTarget className="h-3 w-3 text-brand-cyan" />
              Click anywhere on the map to adjust the GPS marker (click outside the dashed box to test Out-of-Range).
            </p>
          </div>
        </section>
      </div>

      {/* Bottom submit bar */}
      <section className="dash-glass-card flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              inZone || advisoryMode
                ? 'bg-brand-cyan shadow-[0_0_8px_#18C8FF]'
                : 'bg-amber-400 shadow-[0_0_8px_#fbbf24]'
            }`}
          />
          <div>
            <div className="font-mono text-xs font-bold text-white">
              {inZone
                ? 'Citizen Verification Ready'
                : advisoryMode
                  ? 'Advisory Submission Enabled'
                  : 'Geofence Adjustment Needed'}
            </div>
            <div className="font-mono text-[10px] text-[#9e99ae]">
              {assets.length} asset{assets.length === 1 ? '' : 's'} queued &bull;{' '}
              {inZone ? 'Geofence passed' : 'Outside Sector H-12'} &bull; Model confidence 98%
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={resetDraft}
            className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 font-mono text-xs font-semibold text-[#c9c4d8] transition-colors hover:bg-white/[0.1] hover:text-white"
          >
            Cancel Draft
          </button>

          <button
            type="submit"
            disabled={submitState === 'analyzing' || assets.length === 0 || (!inZone && !advisoryMode)}
            className="btn-cyber-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b84dff] via-[#7b5cff] to-[#18c8ff] px-6 py-2.5 font-mono text-xs font-bold text-white shadow-[0_0_24px_rgba(123,92,255,0.45)] transition-all hover:scale-[1.01] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitState === 'analyzing' ? (
              <>
                <IconSpinner className="h-4 w-4" />
                <span>Running YOLOv8 Analysis...</span>
              </>
            ) : submitState === 'submitted' ? (
              <>
                <IconCheckCircle className="h-4 w-4" />
                <span>Report Submitted</span>
              </>
            ) : (
              <>
                <IconBolt className="h-4 w-4" />
                <span>Run AI Telemetry &amp; Submit Report</span>
              </>
            )}
          </button>
        </div>
      </section>

      {submitState === 'submitted' && (
        <div
          role="status"
          className="auth-slide-down flex flex-col justify-between gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-xs text-emerald-100 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <IconCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
            <div>
              <p className="font-mono font-bold text-white">Telemetry Queued for Verification</p>
              <p className="mt-0.5 text-emerald-100/85">
                {defectType} ({severity} severity) logged at {lat}° N, {lon}° E with {assets.length} evidence asset
                {assets.length === 1 ? '' : 's'}.
              </p>
            </div>
          </div>
          <Link
            to={ROUTES.MY_REPORTS}
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-emerald-400 px-4 py-2 font-mono text-xs font-bold text-[#052318] transition hover:bg-emerald-300"
          >
            View in My Reports
          </Link>
        </div>
      )}
    </form>
  );
}
