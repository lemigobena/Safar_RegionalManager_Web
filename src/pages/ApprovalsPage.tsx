import type { RegionalStation } from '../types';

export function ApprovalsPage({ stations }: { stations: RegionalStation[] }) {
  const flaggedStations = stations.filter((s) => s.flaggedCount > 0);
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Regional Compliance &amp; Flags</h1>
          <p className="page-subtitle">Stations with open unapproved departure flags</p>
        </div>
      </div>
      <div className="card">
        {flaggedStations.length === 0 ? (
          <p>All stations in the region are 100% compliant today.</p>
        ) : (
          flaggedStations.map((s) => (
            <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
              <span><strong>{s.name}</strong> ({s.city}) &mdash; Manager: {s.managerName}</span>
              <span className="badge badge-flagged">{s.flaggedCount} Flagged Trip(s)</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
