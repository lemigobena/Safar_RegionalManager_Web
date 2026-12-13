import { REGIONAL_METRICS } from '../api/reports.api';

export function ReportsPage() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Regional Analytics</h1>
          <p className="page-subtitle">Aggregated passenger throughput and revenue across regional terminals</p>
        </div>
      </div>
      <div className="kpi-grid">
        <div className="card"><div className="kpi-label">Total Stations</div><div className="kpi-value">{REGIONAL_METRICS.totalStations}</div></div>
        <div className="card"><div className="kpi-label">Active Corridors</div><div className="kpi-value">{REGIONAL_METRICS.activeCorridors}</div></div>
        <div className="card"><div className="kpi-label">Regional Revenue</div><div className="kpi-value">{REGIONAL_METRICS.regionalRevenueEtb.toLocaleString()} ETB</div></div>
      </div>
    </div>
  );
}
