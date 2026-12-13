import { useState, type FormEvent } from 'react';
import type { RegionalStation } from '../types';

interface StationsPageProps {
  stations: RegionalStation[];
  onAddStationManager: (station: Omit<RegionalStation, 'id' | 'departuresToday' | 'flaggedCount'>) => void;
  onRemove: (id: string) => void;
}

export function StationsPage({ stations, onAddStationManager, onRemove }: StationsPageProps) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [managerName, setManagerName] = useState('');
  const [managerEmail, setManagerEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAddStationManager({ name, city, managerName, managerEmail });
    setName(''); setCity(''); setManagerName(''); setManagerEmail('');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Stations &amp; Station Managers</h1>
          <p className="page-subtitle">Provision and manage Station Manager accounts in your jurisdiction</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 20, alignItems: 'start' }}>
        <form className="card" onSubmit={handleSubmit}>
          <h2 style={{ fontSize: '1rem', marginBottom: 12 }}>Assign Station Manager</h2>
          <div className="form-group"><label htmlFor="st-name">Station Name</label><input id="st-name" required value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div className="form-group"><label htmlFor="st-city">City</label><input id="st-city" required value={city} onChange={(e) => setCity(e.target.value)} /></div>
          <div className="form-group"><label htmlFor="sm-name">Manager Name</label><input id="sm-name" required value={managerName} onChange={(e) => setManagerName(e.target.value)} /></div>
          <div className="form-group"><label htmlFor="sm-mail">Manager Email</label><input id="sm-mail" type="email" required value={managerEmail} onChange={(e) => setManagerEmail(e.target.value)} /></div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Register Station Manager</button>
        </form>

        <div tabIndex={0} role="region" aria-labelledby="st-list-cap" className="table-wrapper">
          <table>
            <caption id="st-list-cap" style={{ textAlign: 'left', padding: '12px 14px', fontWeight: 700 }}>Regional Stations</caption>
            <thead><tr><th>Station</th><th>Manager</th><th>Email</th><th>Action</th></tr></thead>
            <tbody>
              {stations.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.name}</strong><div style={{ fontSize: '0.78rem', color: '#475569' }}>{s.city}</div></td>
                  <td>{s.managerName}</td>
                  <td className="mono">{s.managerEmail}</td>
                  <td><button type="button" className="btn btn-danger" onClick={() => onRemove(s.id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
