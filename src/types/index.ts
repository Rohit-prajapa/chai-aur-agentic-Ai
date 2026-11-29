export interface User {
  id: string;
  email: string;
  created_at?: string;
}

export type ActiveTab = 'dashboard' | 'playground' | 'memories';
