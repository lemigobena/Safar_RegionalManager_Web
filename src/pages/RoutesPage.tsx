import type { RegionalRoute } from '../types';

export function RoutesPage({ routes }: { routes: RegionalRoute[] }) {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Regional Corridors &amp; Routes</h1>
          <p className="page-subtitle">Official Ministry fares and active trip volume per corridor</p>
        </div>
      </div>
      <div tabIndex={0} role="region" aria-labelledby="rt-cap" className="table-wrapper">
        <table>
          <caption id="rt-cap" style={{ textAlign: 'left', padding: '12px 14px', fontWeight: 700 }}>Active Corridors</caption>
          <thead><tr><th>Origin</th><th>Destination</th><th>Official Fare</th><th>Trips Today</th></tr></thead>
          <tbody>
            {routes.map((r) => (
              <tr key={r.id}>
                <td><strong>{r.origin}</strong></td>
                <td><strong>{r.destination}</strong></td>
                <td className="tabular">{r.officialFareEtb} ETB</td>
                <td className="tabular">{r.activeTripsToday}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
