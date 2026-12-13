import { MOCK_REGIONAL_MANAGER } from './client';

export function loginRegionalManager(email: string) {
  return { ...MOCK_REGIONAL_MANAGER, email: email || MOCK_REGIONAL_MANAGER.email };
}
