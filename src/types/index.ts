export type Language = 'EN' | 'AM' | 'AO';

export interface RegionalStation {
  id: string;
  name: string;
  city: string;
  managerName: string;
  managerEmail: string;
  departuresToday: number;
  flaggedCount: number;
}

export interface RegionalRoute {
  id: string;
  origin: string;
  destination: string;
  officialFareEtb: number;
  activeTripsToday: number;
}
