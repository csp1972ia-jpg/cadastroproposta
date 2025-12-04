export type UserRole = 'admin' | 'user';

export type ProposalStatus = 'Enviado' | 'Aceito' | 'Rejeitado';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  created_at: string;
}

export interface Proposal {
  id: string;
  user_id: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  value: number;
  description: string;
  status: ProposalStatus;
  pdf_url?: string;
  created_at: string;
  responded_at?: string;
}

export interface ChartData {
  name: string;
  value: number;
}