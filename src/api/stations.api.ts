import type { RegionalStation } from '../types';

export const INITIAL_STATIONS: RegionalStation[] = [
  { id: 'stn-1', name: 'Adama Main Terminal', city: 'Adama', managerName: 'Girma T.', managerEmail: 'girma.sm@safar.gov.et', departuresToday: 34, flaggedCount: 0 },
  { id: 'stn-2', name: 'Bishoftu Bus Station', city: 'Bishoftu', managerName: 'Bontu K.', managerEmail: 'bontu.sm@safar.gov.et', departuresToday: 21, flaggedCount: 1 },
  { id: 'stn-3', name: 'Shashamane Hub', city: 'Shashamane', managerName: 'Obsa D.', managerEmail: 'obsa.sm@safar.gov.et', departuresToday: 29, flaggedCount: 0 },
];
