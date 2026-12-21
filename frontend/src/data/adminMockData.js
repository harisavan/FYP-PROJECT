// Mock data for the Admin portal. Replace with API calls later:
//   GET /api/hazards (filters), GET /api/stats, GET /api/users?role=RepairCrew
// Hazard classes are only Pothole, Crack and Garbage (SRS).

export const TYPE_LABEL = { pothole: 'Pothole', crack: 'Crack', garbage: 'Garbage' };
export const TYPE_LIST = ['pothole', 'crack', 'garbage'];
export const SEVERITY_LIST = ['High', 'Medium', 'Low'];
export const STATUS_LIST = ['Reported', 'Verified', 'Scheduled', 'Resolved', 'Rejected'];

// aiStatus: Completed | NeedsReview | Failed   (FR-AI-07, FR-AI-09)
// daysAgo: 0 = today. assignedCrew only for Scheduled / Resolved hazards.
export const HAZARDS = [
  { id: 'SPOT-9830', type: 'crack', severity: 'Low', score: 0.21, confidence: 34.0, status: 'Reported', aiStatus: 'NeedsReview', location: 'Service Road North', sector: 'Sector H-12/1', reporter: 'Zainab Tariq', reports: 1, daysAgo: 0, when: '20 min ago', media: 'Photo', source: 'Manual', crew: null },
  { id: 'SPOT-9827', type: 'garbage', severity: 'Medium', score: null, confidence: null, status: 'Reported', aiStatus: 'Failed', location: 'Street 12', sector: 'Sector H-12/3', reporter: 'M. Haris Aziz', reports: 1, daysAgo: 0, when: '1 hour ago', media: 'Video', source: 'Auto-GPS', crew: null },
  { id: 'SPOT-9821', type: 'pothole', severity: 'High', score: 0.82, confidence: 96.2, status: 'Scheduled', aiStatus: 'Completed', location: 'Kashmir Highway WB, opp. NUST Gate 2', sector: 'Sector H-12', reporter: 'Imran Qureshi', reports: 3, daysAgo: 0, when: '2 hours ago', media: 'Photo', source: 'Auto-GPS', crew: 'Repair Crew #04' },
  { id: 'SPOT-9818', type: 'garbage', severity: 'High', score: 0.74, confidence: 91.8, status: 'Reported', aiStatus: 'Completed', location: 'Street 14, Service Road West', sector: 'Sector H-12/4', reporter: 'Bilal K. Shah', reports: 2, daysAgo: 0, when: '3 hours ago', media: 'Video', source: 'Auto-GPS', crew: null },
  { id: 'SPOT-9812', type: 'crack', severity: 'Medium', score: 0.52, confidence: 88.5, status: 'Reported', aiStatus: 'Completed', location: 'Street 9', sector: 'Sector H-12/2', reporter: 'Sana Malik', reports: 1, daysAgo: 0, when: '5 hours ago', media: 'Photo', source: 'Auto-GPS', crew: null },
  { id: 'SPOT-9807', type: 'pothole', severity: 'Medium', score: 0.55, confidence: 88.4, status: 'Scheduled', aiStatus: 'Completed', location: 'Street 14', sector: 'Sector H-12/4', reporter: 'Hamza Rafiq', reports: 1, daysAgo: 1, when: '1 day ago', media: 'Photo', source: 'Auto-GPS', crew: 'Repair Crew #04' },
  { id: 'SPOT-9801', type: 'pothole', severity: 'High', score: 0.7, confidence: 93.1, status: 'Verified', aiStatus: 'Completed', location: 'Corner Avenue 1 & Street 4', sector: 'Sector H-12/1', reporter: 'Imran Qureshi', reports: 1, daysAgo: 1, when: '1 day ago', media: 'Photo', source: 'Manual', crew: null },
  { id: 'SPOT-9790', type: 'crack', severity: 'Medium', score: 0.49, confidence: 84.1, status: 'Scheduled', aiStatus: 'Completed', location: 'Street 9', sector: 'Sector H-12/2', reporter: 'Sana Malik', reports: 2, daysAgo: 1, when: '1 day ago', media: 'Video', source: 'Auto-GPS', crew: 'Repair Crew #04' },
  { id: 'SPOT-9784', type: 'garbage', severity: 'Medium', score: 0.58, confidence: 87.0, status: 'Verified', aiStatus: 'Completed', location: 'Market Alley', sector: 'H-12 Commercial', reporter: 'Farah Naz', reports: 1, daysAgo: 2, when: '2 days ago', media: 'Photo', source: 'Auto-GPS', crew: null },
  { id: 'SPOT-9776', type: 'pothole', severity: 'Low', score: 0.31, confidence: 79.9, status: 'Reported', aiStatus: 'Completed', location: 'Avenue 4', sector: 'Sector H-12/3', reporter: 'Hamza Rafiq', reports: 1, daysAgo: 2, when: '2 days ago', media: 'Photo', source: 'Auto-GPS', crew: null },
  { id: 'SPOT-9766', type: 'crack', severity: 'Low', score: 0.28, confidence: 79.5, status: 'Scheduled', aiStatus: 'Completed', location: 'Link Road near Hostel Block B', sector: 'Sector H-12', reporter: 'Zainab Tariq', reports: 1, daysAgo: 2, when: '2 days ago', media: 'Photo', source: 'Manual', crew: 'Repair Crew #04' },
  { id: 'SPOT-9758', type: 'pothole', severity: 'High', score: 0.78, confidence: 95.0, status: 'Resolved', aiStatus: 'Completed', location: 'Corner Avenue 1 & Street 4', sector: 'Sector H-12', reporter: 'Imran Qureshi', reports: 2, daysAgo: 3, when: '3 days ago', media: 'Photo', source: 'Auto-GPS', crew: 'Repair Crew #04' },
  { id: 'SPOT-9744', type: 'garbage', severity: 'High', score: 0.69, confidence: 91.8, status: 'Resolved', aiStatus: 'Completed', location: 'Service Road South', sector: 'Sector H-12/2', reporter: 'M. Haris Aziz', reports: 1, daysAgo: 3, when: '3 days ago', media: 'Video', source: 'Auto-GPS', crew: 'Sanitation Squad #01' },
  { id: 'SPOT-9741', type: 'crack', severity: 'Medium', score: 0.47, confidence: 85.2, status: 'Resolved', aiStatus: 'Completed', location: 'Kashmir Highway Eastbound', sector: 'Sector H-12', reporter: 'Bilal K. Shah', reports: 1, daysAgo: 4, when: '4 days ago', media: 'Photo', source: 'Auto-GPS', crew: 'Repair Crew #04' },
  { id: 'SPOT-9730', type: 'crack', severity: 'Low', score: 0.25, confidence: 77.0, status: 'Resolved', aiStatus: 'Completed', location: 'Main Street Road North', sector: 'Sector H-12/1', reporter: 'Farah Naz', reports: 1, daysAgo: 5, when: '5 days ago', media: 'Photo', source: 'Manual', crew: 'Repair Crew #02' },
  { id: 'SPOT-9712', type: 'pothole', severity: 'Medium', score: 0.51, confidence: 90.0, status: 'Resolved', aiStatus: 'Completed', location: 'NUST Gate 3 Intersection', sector: 'Sector H-12', reporter: 'Sana Malik', reports: 1, daysAgo: 6, when: '6 days ago', media: 'Photo', source: 'Auto-GPS', crew: 'Repair Crew #02' },
  { id: 'SPOT-9690', type: 'pothole', severity: 'High', score: 0.76, confidence: 94.2, status: 'Resolved', aiStatus: 'Completed', location: 'Street 68', sector: 'Sub-Sector G-11/3', reporter: 'Hamza Rafiq', reports: 2, daysAgo: 8, when: '8 days ago', media: 'Video', source: 'Auto-GPS', crew: 'Repair Crew #04' },
  { id: 'SPOT-9655', type: 'crack', severity: 'Medium', score: 0.46, confidence: 83.3, status: 'Rejected', aiStatus: 'Completed', location: 'Service Road East', sector: 'Sector H-12/1', reporter: 'Zainab Tariq', reports: 1, daysAgo: 9, when: '9 days ago', media: 'Photo', source: 'Manual', crew: null, rejectionReason: 'The photo does not show a hazard.' },
  { id: 'SPOT-9610', type: 'pothole', severity: 'Low', score: 0.3, confidence: 78.1, status: 'Resolved', aiStatus: 'Completed', location: 'Avenue 4', sector: 'Sector H-12/3', reporter: 'Farah Naz', reports: 1, daysAgo: 12, when: '12 days ago', media: 'Photo', source: 'Auto-GPS', crew: 'Repair Crew #02' },
  { id: 'SPOT-9577', type: 'garbage', severity: 'High', score: 0.72, confidence: 90.4, status: 'Resolved', aiStatus: 'Completed', location: 'Gate 4 Approach Road', sector: 'Sector H-12', reporter: 'Bilal K. Shah', reports: 2, daysAgo: 15, when: '15 days ago', media: 'Video', source: 'Auto-GPS', crew: 'Sanitation Squad #01' },
  { id: 'SPOT-9540', type: 'crack', severity: 'Low', score: 0.26, confidence: 76.4, status: 'Rejected', aiStatus: 'Completed', location: 'Outer Ring Connector', sector: 'Sector H-12/5', reporter: 'Hamza Rafiq', reports: 1, daysAgo: 18, when: '18 days ago', media: 'Photo', source: 'Manual', crew: null, rejectionReason: 'The photo is out of focus.' },
  { id: 'SPOT-9500', type: 'pothole', severity: 'Medium', score: 0.5, confidence: 89.1, status: 'Resolved', aiStatus: 'Completed', location: 'Market Alley', sector: 'H-12 Commercial', reporter: 'Imran Qureshi', reports: 1, daysAgo: 25, when: '25 days ago', media: 'Photo', source: 'Auto-GPS', crew: 'Repair Crew #02' },
];

export const CREWS = [
  { name: 'Repair Crew #04', lead: 'Tariq Mahmood', type: 'Repair' },
  { name: 'Repair Crew #02', lead: 'Usman Ali', type: 'Repair' },
  { name: 'Sanitation Squad #01', lead: 'Farooq Ahmed', type: 'Sanitation' },
];

export const getHazardById = (id) => HAZARDS.find((h) => h.id === id);

const count = (list, fn) => list.filter(fn).length;

// All dashboard numbers are calculated from HAZARDS so the cards, charts and tables always agree.
export function summarize() {
  const isActive = (h) => h.status !== 'Resolved' && h.status !== 'Rejected';
  const active = HAZARDS.filter(isActive);

  const perDay = [6, 5, 4, 3, 2, 1, 0].map((d) => {
    const day = HAZARDS.filter((h) => h.daysAgo === d);
    return {
      label: d === 0 ? 'Today' : `${d}d ago`,
      High: count(day, (h) => h.severity === 'High'),
      Medium: count(day, (h) => h.severity === 'Medium'),
      Low: count(day, (h) => h.severity === 'Low'),
    };
  });

  return {
    total: HAZARDS.length,
    active: active.length,
    awaitingReview: count(HAZARDS, (h) => h.status === 'Reported'),
    needsAttention: count(HAZARDS, (h) => h.status === 'Reported' && h.aiStatus !== 'Completed'),
    scheduled: count(HAZARDS, (h) => h.status === 'Scheduled'),
    resolvedWeek: count(HAZARDS, (h) => h.status === 'Resolved' && h.daysAgo <= 6),
    bySeverity: Object.fromEntries(SEVERITY_LIST.map((s) => [s, count(active, (h) => h.severity === s)])),
    byType: Object.fromEntries(TYPE_LIST.map((t) => [t, count(active, (h) => h.type === t)])),
    byStatus: Object.fromEntries(STATUS_LIST.map((s) => [s, count(HAZARDS, (h) => h.status === s)])),
    perDay,
    crews: CREWS.map((c) => ({
      ...c,
      active: count(HAZARDS, (h) => h.status === 'Scheduled' && h.crew === c.name),
      resolvedWeek: count(HAZARDS, (h) => h.status === 'Resolved' && h.crew === c.name && h.daysAgo <= 6),
    })),
  };
}