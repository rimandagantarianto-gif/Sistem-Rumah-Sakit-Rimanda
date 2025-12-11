export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  FINANCE = 'FINANCE',
  CLINICAL = 'CLINICAL',
  AUDIT = 'AUDIT'
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  module: 'FINANCE' | 'CLINICAL' | 'SYSTEM';
  details: string;
}

// Finance Types (BLU Specific)
export interface ReceivableData {
  category: 'Lancar' | 'Kurang Lancar' | 'Macet';
  ageRange: string;
  amount: number;
  provisionRate: number; // 0.0, 0.5, 1.0
}

export interface FinancialStatement {
  assets: {
    current: number;
    fixed: number;
    accumulatedDepreciation: number;
  };
  liabilities: {
    shortTerm: number;
    longTerm: number;
  };
  equity: number;
}

// Clinical Types
export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
  isWarning?: boolean;
}

export interface PatientMockData {
  id: string;
  name: string;
  diagnosis: string;
  lastVisit: string;
  notes: string; // Unstructured data for summarization
}
