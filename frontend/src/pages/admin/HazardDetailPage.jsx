import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import { TYPE_LABEL } from '@/data/adminMockData';
import { getHazardDetail } from '@/data/adminDetailData';
import { createWorkOrder } from '@/data/opsStore';
import HazardThumb from '@/components/citizen/HazardThumb';
import { IconArrowBack, IconCheckCircle, IconInfo } from '@/components/auth/AuthIcons';
import { IconAlertTriangle } from '@/components/citizen/CitizenIcons';
import { SeverityPill } from '@/components/shared/SharedUi';
import { AiStatusPill, HazardStatusPill, TypePill } from '@/components/admin/AdminUi';
import SchematicMap from '@/components/admin/SchematicMap';
import VerifyRejectPanel from '@/components/admin/VerifyRejectPanel';
import WorkOrderForm from '@/components/admin/WorkOrderForm';

const card = 'dash-glass-card rounded-2xl p-5 sm:p-6';
const h2 = 'mb-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]';

// key={id}: opening another hazard resets the screen
export default function HazardDetailPage() {
  const { id } = useParams();
  return <HazardDetailInner key={id} id={id} />;
}

function HazardDetailInner({ id }) {
  const [h, setH] = useState(() => getHazardDetail(id));
  const [reopening, setReopening] = useState(false);
  const [reopenReason, setReopenReason] = useState('');
    const [orderError, setOrderError] = useState('');

  if (!h) {
    return (
      <div className="dash-glass-card mx-auto max-w-xl rounded-2xl p-10 text-center">
        <h1 className="text-2xl font-bold text-white">Hazard not found</h1>
        <p className="mt-2 text-sm text-[#a9a4b8]">No hazard with the ID {id} exists.</p>
        <Link to={ROUTES.ADMIN_HAZARDS} className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-white/[0.09]">
          <IconArrowBack className="h-3.5 w-3.5" /> Back to Hazards List
        </Link>
      </div>
    );
  }

  // Every change also writes an audit event (FR-ADM-11). Real app: PATCH /api/hazards/{id}/verify, /reject ...
  const update = (patch, label) => setH((p) => ({ ...p, ...patch, events: [...p.events, { label, time: 'Just now' }] }));

  const verify = ({ type, severity }) => {
    const changed = type !== h.type || severity !== h.severity;
    update({ status: 'Verified', type, severity }, `Verified by Admin${changed ? ` (set to ${TYPE_LABEL[type]}, ${severity})` : ''}`);
  };
  const reject = (reason) => update({ status: 'Rejected', rejectionReason: reason }, `Rejected: ${reason}`);
  const retryAi = () => update({ aiStatus: 'Completed', confidence: 82.4, detections: [{ cls: TYPE_LABEL[h.type], confidence: 82.4, box: '140, 100, 190 x 125 px', trackId: null }] }, 'AI analysis retried: result stored');
    const createOrder = ({ crew, priority, dueDate, notes }) => {
    // saved in the shared store, so it also appears on the Work Orders screen
    const res = createWorkOrder({ hazard: h, crewName: crew, priority, dueDate, notes });
    if (res.error) {
      setOrderError(res.error);
      return;
    }
    setOrderError('');
    const wo = { id: res.workOrder.id, crew, priority, due: dueDate, notes };
    update({ status: 'Scheduled', crew, workOrder: wo, needsAssignment: false }, `Work order ${wo.id} assigned to ${crew}`);
  
  };
  const reopen = () => {
    update({ status: 'Scheduled', needsAssignment: true, crew: null, workOrder: null }, `Reopened by Admin${reopenReason.trim() ? `: ${reopenReason.trim()}` : ''}`);
    setReopening(false);
    setReopenReason('');
  };

  const mismatch = h.userSelectedType !== h.type;
  const wantsOrder = h.status === 'Verified' || h.needsAssignment;

  return (
    <div className="dash-stagger space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-[#b7b2c6]">
        <Link to={ROUTES.ADMIN_HAZARDS} className="inline-flex items-center gap-1.5 hover:text-white">
          <IconArrowBack className="h-3.5 w-3.5" /> Hazards List
        </Link>
        <span className="text-[#6f6b7d]">/</span>
        <span className="text-white">#{h.id}</span>
      </nav>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          <HazardStatusPill status={h.status} />
          <TypePill type={h.type} />
          <SeverityPill level={h.severity} />
          <AiStatusPill aiStatus={h.aiStatus} />
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Hazard #{h.id}</h1>
        <p className="mt-1 text-sm text-[#a9a4b8]">
          {h.location}, {h.sector} &bull; reported {h.when} by {h.reporter}
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* ------------------------------------------------ right column first on phones */}
        <div className="order-1 space-y-6 lg:order-2 lg:col-span-2">
          <section className={card} aria-labelledby="decision-title">
            <h2 id="decision-title" className={h2}>
              {h.status === 'Reported' ? 'Review and decide' : wantsOrder ? 'Create work order' : 'Status'}
            </h2>

            {h.status === 'Reported' && <VerifyRejectPanel hazard={h} onVerify={verify} onReject={reject} />}

            {wantsOrder && (
              <>
                {h.needsAssignment && <p className="mb-3 text-xs text-amber-200">This hazard was reopened. Make a new assignment.</p>}
                                {orderError && (
                  <p className="mb-3 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200" role="alert">
                    {orderError}
                  </p>
                )}
                <WorkOrderForm hazard={h} onSubmit={createOrder} />
              </>
            )}

            {h.status === 'Scheduled' && !h.needsAssignment && h.workOrder && (
              <dl className="space-y-3">
                {[
                  ['Work order', h.workOrder.id],
                  ['Assigned crew', h.workOrder.crew],
                  ['Priority', h.workOrder.priority],
                  ['Due', h.workOrder.due],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">{k}</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-white">{v}</dd>
                  </div>
                ))}
                {h.workOrder.notes && <p className="text-xs text-[#a9a4b8]">Notes: {h.workOrder.notes}</p>}
                <p className="flex items-center gap-2 text-xs text-violet-200">
                  <IconInfo className="h-4 w-4 shrink-0" /> The crew and the reporter have been notified.
                </p>
              </dl>
            )}

            {h.status === 'Resolved' && (
              <div className="space-y-4">
                <p className="flex items-start gap-2 text-sm text-emerald-200">
                  <IconCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                  Closed by {h.crew} with completion proof.
                </p>
                {!reopening ? (
                  <button type="button" onClick={() => setReopening(true)} className="inline-flex w-full items-center justify-center rounded-xl border border-white/[0.15] bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60">
                    Reopen hazard
                  </button>
                ) : (
                  <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 p-3" role="alertdialog" aria-label="Confirm reopen">
                    <p className="text-sm font-semibold text-white">Reopen this hazard?</p>
                    <p className="mt-1 text-xs text-amber-100/80">It goes back to Scheduled and needs a new assignment.</p>
                    <label htmlFor="reopen-reason" className="mt-3 block font-mono text-[10px] uppercase tracking-wider text-[#c9c4d8]">
                      Reason (optional)
                    </label>
                    <textarea id="reopen-reason" rows={2} value={reopenReason} onChange={(e) => setReopenReason(e.target.value)} className="mt-1 w-full rounded-lg border border-white/[0.1] bg-[#1d1c22]/85 px-3 py-2 text-sm text-[#e7e4ef] focus:outline-none focus:ring-2 focus:ring-brand-cyan/30" />
                    <div className="mt-3 flex gap-2">
                      <button type="button" onClick={reopen} className="flex-1 rounded-lg bg-amber-400 px-3 py-2 font-mono text-xs font-semibold text-black hover:bg-amber-300">
                        Yes, reopen
                      </button>
                      <button type="button" onClick={() => setReopening(false)} className="flex-1 rounded-lg border border-white/[0.15] px-3 py-2 font-mono text-xs font-semibold text-white hover:bg-white/[0.08]">
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {h.status === 'Rejected' && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-red-300">Rejection reason</p>
                <p className="mt-1 text-sm text-white">{h.rejectionReason}</p>
              </div>
            )}
          </section>

          <section className={card} aria-labelledby="audit-title">
            <h2 id="audit-title" className={h2}>
              Activity log
            </h2>
            <ol className="space-y-4 border-l border-white/[0.1] pl-4">
              {h.events.map((e, i) => (
                <li key={`${e.label}-${i}`} className="relative">
                  <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-brand-violet" />
                  <p className="text-sm text-[#e7e4ef]">{e.label}</p>
                  <p className="font-mono text-[10px] text-[#8f8a9f]">{e.time}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* ------------------------------------------------ left column */}
        <div className="order-2 space-y-6 lg:order-1 lg:col-span-3">
          {h.aiStatus === 'Failed' && (
            <div className="flex flex-col gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 sm:flex-row sm:items-center sm:justify-between" role="alert">
              <p className="flex items-start gap-2 text-sm text-red-100">
                <IconAlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                The automatic analysis failed. The report was saved, so you can review it manually or retry the analysis.
              </p>
              <button type="button" onClick={retryAi} className="shrink-0 rounded-lg bg-red-500 px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-red-400">
                Retry AI analysis
              </button>
            </div>
          )}
          {h.aiStatus === 'NeedsReview' && (
            <p className="flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100" role="status">
              <IconAlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
              The best AI confidence ({h.confidence}%) is below the 40% review threshold. Check the photo before you decide.
            </p>
          )}
          {mismatch && (
            <p className="flex items-start gap-2 rounded-2xl border border-brand-violet/30 bg-brand-violet/10 p-4 text-sm text-violet-100" role="status">
              <IconInfo className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" />
              The reporter selected <strong>{TYPE_LABEL[h.userSelectedType]}</strong>, but the AI detected <strong>{TYPE_LABEL[h.type]}</strong>. You can correct the type when you verify.
            </p>
          )}

          <section className={card} aria-labelledby="media-title">
            <h2 id="media-title" className={h2}>
              Media and AI result
            </h2>
            <div className="flex h-60 items-center justify-center overflow-hidden rounded-xl bg-[#121118]">
              <div className="scale-[1.6]">
                <HazardThumb type={h.type} badge={h.media === 'Video' ? 'VIDEO' : 'PHOTO'} />
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ['Severity score', h.score != null ? h.score.toFixed(2) : '-'],
                ['Confidence', h.confidence != null ? `${h.confidence}%` : '-'],
                ['Media', h.media],
                ['Model', h.modelVersion],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">{k}</dt>
                  <dd className="mt-0.5 break-words text-sm font-semibold text-white">{v}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mb-2 mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a9a4b8]">Detections</h3>
            {h.detections.length === 0 ? (
              <p className="text-sm text-[#a9a4b8]">No detections stored.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <thead>
                    <tr className="text-[#8f8a9f]">
                      {['Class', 'Confidence', 'Bounding box', 'Track ID'].map((c) => (
                        <th key={c} scope="col" className="pb-2 pr-3 font-mono text-[10px] font-semibold uppercase tracking-wider">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {h.detections.map((d, i) => (
                      <tr key={i} className="border-t border-white/[0.06] text-[#e7e4ef]">
                        <td className="py-2 pr-3">{d.cls}</td>
                        <td className="py-2 pr-3 font-mono">{d.confidence}%</td>
                        <td className="py-2 pr-3 font-mono text-xs">{d.box}</td>
                        <td className="py-2 font-mono">{d.trackId ?? '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="dash-glass-card overflow-hidden rounded-2xl" aria-labelledby="loc-title">
            <div className="flex items-center justify-between gap-3 p-5 pb-3 sm:px-6">
              <h2 id="loc-title" className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a4b8]">
                Location
              </h2>
              <span className="font-mono text-[11px] text-[#8f8a9f]">{h.sector}</span>
            </div>
            <SchematicMap pins={[{ id: h.id, lat: h.lat, lng: h.lng, severity: h.severity, status: h.status, type: h.type }]} focusId={h.id} className="h-60" label={`Location of ${h.id}`} />
            <dl className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3 sm:px-6">
              {[
                ['Coordinates', `${h.lat.toFixed(4)}, ${h.lng.toFixed(4)}`],
                ['Location source', h.source],
                ['GPS accuracy', h.accuracy],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8f8a9f]">{k}</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={card} aria-labelledby="reports-title">
            <h2 id="reports-title" className={h2}>
              Reporter and merged reports
            </h2>
            <p className="text-sm text-[#e7e4ef]">
              First reported by <strong>{h.reporter}</strong> {h.when}.
            </p>
            {h.merged.length === 0 ? (
              <p className="mt-2 text-sm text-[#a9a4b8]">No other report was merged into this hazard.</p>
            ) : (
              <>
                <p className="mt-2 text-sm text-violet-200">{h.merged.length} more report{h.merged.length > 1 ? 's' : ''} of the same type within 10 m were merged:</p>
                <ul className="mt-3 space-y-2">
                  {h.merged.map((m, i) => (
                    <li key={i} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-sm text-[#d6d2e2]">
                      {m.reporter} <span className="text-[#8f8a9f]">&bull; {m.when} &bull; {m.distance}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}