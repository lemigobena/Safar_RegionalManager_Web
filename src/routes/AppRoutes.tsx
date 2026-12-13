import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { loginRegionalManager } from '../api/auth.api';
import { INITIAL_ROUTES } from '../api/routes.api';
import { INITIAL_STATIONS } from '../api/stations.api';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ApprovalsPage } from '../pages/ApprovalsPage';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { ReportsPage } from '../pages/ReportsPage';
import { RoutesPage } from '../pages/RoutesPage';
import { StationsPage } from '../pages/StationsPage';
import type { Language, RegionalStation } from '../types';

export function AppRoutes() {
  const [user, setUser] = useState<ReturnType<typeof loginRegionalManager> | null>(() => loginRegionalManager(''));
  const [lang, setLang] = useState<Language>('EN');
  const [stations, setStations] = useState<RegionalStation[]>(INITIAL_STATIONS);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={(e) => setUser(loginRegionalManager(e))} />} />
        <Route
          path="/"
          element={
            <ProtectedRoute isAuthenticated={Boolean(user)}>
              <DashboardLayout
                region={user?.region ?? ''}
                managerName={user?.name ?? ''}
                lang={lang}
                onLangChange={setLang}
                onLogout={() => setUser(null)}
              />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage stations={stations} />} />
          <Route
            path="stations"
            element={
              <StationsPage
                stations={stations}
                onAddStationManager={(st) =>
                  setStations((p) => [{ ...st, id: `stn-${Date.now()}`, departuresToday: 0, flaggedCount: 0 }, ...p])
                }
                onRemove={(id) => setStations((p) => p.filter((s) => s.id !== id))}
              />
            }
          />
          <Route path="routes" element={<RoutesPage routes={INITIAL_ROUTES} />} />
          <Route path="approvals" element={<ApprovalsPage stations={stations} />} />
          <Route path="reports" element={<ReportsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
