import { CREW_TASKS } from './crewMockData';
import { HAZARDS, TYPE_LABEL } from './adminMockData';
import { activeCrewsFor, crewTypeFor } from './opsStore';

// ---------------------------------------------------------------- service area (GeoJSON-style ring: [lat, lng])
export const BOUNDARY = {
  name: 'Sector H-12 Phase 1',
  ring: [
    [33.6498, 72.9842],
    [33.6504, 73.0008],
    [33.6384, 73.0018],
    [33.6342, 72.9962],
    [33.6352, 72.9832],
  ],
};
// Map frame used by SchematicMap
export const MAP_BOUNDS = { latMin: 33.632, latMax: 33.652, lngMin: 72.98, lngMax: 73.004 };

const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

/** Coordinates of a hazard. Hazards that have a crew task use the task coordinates. */
export function coordsOf(h) {
  const task = CREW_TASKS.find((t) => t.hazardId === h.id);
  if (task) return task.coords;
  const a = hash(h.id);
  const lat = 33.6385 + ((a % 997) / 997) * 0.0095;
  const lng = 72.9875 + (((a >> 7) % 991) / 991) * 0.0125;
  return { lat, lng };
}

/** Every hazard with coordinates, for the map */
export const MAP_HAZARDS = HAZARDS.map((h) => ({ ...h, ...coordsOf(h) }));

// What the reporter selected can differ from what the AI detected (FR-AI-08)
const SELECTED_OVERRIDE = { 'SPOT-9812': 'pothole', 'SPOT-9776': 'crack', 'SPOT-9830': 'pothole' };

export { crewTypeFor };
// Only active crew accounts of the matching type (see Crew Management)
export const crewsFor = (type) => activeCrewsFor(type);

/** Detail record used by the Hazard Detail / Verification screen. Real app: GET /api/hazards/{id} */
export function getHazardDetail(id) {
  const h = HAZARDS.find((x) => x.id === id);
  if (!h) return null;
  const { lat, lng } = coordsOf(h);
  const a = hash(h.id);
  const task = CREW_TASKS.find((t) => t.hazardId === h.id);

  const detections =
    h.aiStatus === 'Failed'
      ? []
      : [
          {
            cls: TYPE_LABEL[h.type],
            confidence: h.confidence,
            box: `${120 + (a % 60)}, ${90 + (a % 40)}, ${180 + (a % 50)} x ${120 + (a % 30)} px`,
            trackId: h.media === 'Video' ? 1 + (a % 4) : null,
          },
        ];

  const workOrder =
    h.status === 'Scheduled' || h.status === 'Resolved'
      ? {
          id: task ? task.id : `WO-2025-${String(Number(h.id.slice(-4)) % 1000).padStart(4, '0')}`,
          crew: h.crew,
          priority: h.severity,
          due: task ? task.due : 'Completed',
          notes: task ? task.adminNote : '',
        }
      : null;

  const merged = Array.from({ length: Math.max(0, h.reports - 1) }, (_, i) => ({
    reporter: ['Sana Malik', 'Hamza Rafiq', 'Farah Naz', 'Bilal K. Shah'][(a + i) % 4],
    when: `${(i + 1) * 12 + 5} min later`,
    distance: `${2 + ((a + i) % 7)} m from the first report`,
  }));

  const events = [
    { label: `Report submitted by ${h.reporter} (${h.media}, ${h.source})`, time: h.when },
    {
      label: h.aiStatus === 'Failed' ? 'AI analysis failed' : h.aiStatus === 'NeedsReview' ? `AI analysis: low confidence (${h.confidence}%), flagged for manual review` : `AI analysis: ${TYPE_LABEL[h.type]} ${h.confidence}%, severity ${h.severity}`,
      time: 'automatic',
    },
  ];
  if (['Verified', 'Scheduled', 'Resolved'].includes(h.status)) events.push({ label: 'Verified by Admin', time: 'after review' });
  if (workOrder) events.push({ label: `Work order ${workOrder.id} assigned to ${workOrder.crew}`, time: 'after review' });
  if (h.status === 'Resolved') events.push({ label: `Closed by ${h.crew} with completion proof`, time: 'on site' });
  if (h.status === 'Rejected') events.push({ label: `Rejected: ${h.rejectionReason}`, time: 'after review' });

  return {
    ...h,
    lat,
    lng,
    userSelectedType: SELECTED_OVERRIDE[h.id] ?? h.type,
    detections,
    modelVersion: 'yolov8-spot-v1.0',
    accuracy: h.source === 'Manual' ? 'Manual pin' : `${[8, 12, 18, 25][a % 4]} m`,
    workOrder,
    merged,
    events,
    needsAssignment: false,
  };
}