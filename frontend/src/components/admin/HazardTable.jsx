import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/routePaths';
import HazardThumb from '@/components/citizen/HazardThumb';
import { SeverityPill } from '@/components/shared/SharedUi';
import { AiStatusPill, HazardStatusPill, TypePill } from './AdminUi';

const HEAD = ['Hazard', 'Type & severity', 'Location', 'AI result', 'Reporter', 'Status', ''];

export default function HazardTable({ rows }) {
  if (rows.length === 0) {
    return (
      <div className="dash-glass-card rounded-2xl p-10 text-center">
        <p className="text-base font-semibold text-white">No hazards match your filters</p>
        <p className="mt-1 text-sm text-[#a9a4b8]">Change the filters or reset them to see every hazard.</p>
      </div>
    );
  }

  return (
    <div className="dash-glass-card overflow-hidden rounded-2xl">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-left">
          <caption className="sr-only">Hazards, newest first</caption>
          <thead>
            <tr className="border-b border-white/[0.08] bg-white/[0.02]">
              {HEAD.map((h, i) => (
                <th key={i} scope="col" className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a9a4b8]">
                  {h || <span className="sr-only">Action</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {rows.map((h) => {
              const detail = ROUTES.ADMIN_HAZARD_DETAIL.replace(':id', h.id);
              const needsAction = h.status === 'Reported';
              return (
                <tr key={h.id} className="transition-colors hover:bg-white/[0.03]">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <HazardThumb type={h.type} badge={h.media === 'Video' ? 'VID' : 'IMG'} size="sm" />
                      <div>
                        <Link to={detail} className="font-mono text-xs font-semibold text-brand-cyan hover:underline">
                          #{h.id}
                        </Link>
                        <p className="mt-0.5 text-[11px] text-[#8f8a9f]">{h.when}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-col items-start gap-1.5">
                      <TypePill type={h.type} />
                      <SeverityPill level={h.severity} />
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm font-semibold text-white">{h.location}</p>
                    <p className="text-xs text-[#8f8a9f]">{h.sector}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-mono text-sm font-semibold text-white">{h.confidence != null ? `${h.confidence.toFixed(1)}%` : '-'}</p>
                    <p className="font-mono text-[10px] text-[#8f8a9f]">{h.source}</p>
                    <div className="mt-1">
                      <AiStatusPill aiStatus={h.aiStatus} />
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="text-sm text-[#e7e4ef]">{h.reporter}</p>
                    {h.reports > 1 && <p className="font-mono text-[10px] text-violet-300">{h.reports} merged reports</p>}
                  </td>
                  <td className="px-4 py-3.5">
                    <HazardStatusPill status={h.status} />
                    {h.crew && <p className="mt-1 font-mono text-[10px] text-[#8f8a9f]">{h.crew}</p>}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <Link
                      to={detail}
                      className={`inline-flex items-center rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan/60 ${
                        needsAction ? 'bg-hero-cta text-white btn-hero-glow' : 'border border-white/[0.12] bg-white/[0.04] text-[#e7e4ef] hover:bg-white/[0.09]'
                      }`}
                    >
                      {needsAction ? 'Review' : 'View'}
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}