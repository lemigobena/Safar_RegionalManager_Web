import { REGIONAL_METRICS } from '../api/reports.api';
import type { RegionalStation } from '../types';

export function DashboardPage({ stations }: { stations: RegionalStation[] }) {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Regional Transport Overview</h1>
          <p className="page-subtitle">Cross-station performance and compliance across the region</p>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="card"><div className="kpi-label">Managed Stations</div><div className="kpi-value">{stations.length}</div></div>
        <div className="card"><div className="kpi-label">Active Corridors</div><div className="kpi-value">{REGIONAL_METRICS.activeCorridors}</div></div>
        <div className="card"><div className="kpi-label">Regional Revenue</div><div className="kpi-value">{REGIONAL_METRICS.regionalRevenueEtb.toLocaleString()} ETB</div></div>
        <div className="card"><div className="kpi-label">Approval Compliance</div><div className="kpi-value">{REGIONAL_METRICS.complianceRatePct}%</div></div>
      </div>

      <div tabIndex={0} role="region" aria-labelledby="reg-stn-cap" className="table-wrapper">
        <table>
          <caption id="reg-stn-cap" style={{ textAlign: 'left', padding: '12px 14px', fontWeight: 700 }}>Station Status</caption>
          <thead><tr><th>Station</th><th>City</th><th>Station Manager</th><th>Departures</th><th>Flagged</th></tr></thead>
          <tbody>
            {stations.map((s) => (
              <tr key={s.id}>
                <td><strong>{s.name}</strong></td>
                <td>{s.city}</td>
                <td>{s.managerName}</td>
                <td className="tabular">{s.departuresToday}</td>
                <td><span className={`badge ${s.flaggedCount > 0 ? 'badge-flagged' : 'badge-approved'}`}>{s.flaggedCount}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
