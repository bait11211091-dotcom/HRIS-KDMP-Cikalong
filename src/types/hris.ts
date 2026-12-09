export type Role = 'manager' | 'employee';

export type ContractStatus = 'PKWTT (Tetap)' | 'PKWT (Kontrak)' | 'Probation' | 'Nonaktif';

export type Division = 'Operasional' | 'Marketing' | 'Keuangan' | 'IT' | 'Produksi';

export interface Employee {
  id: string;
  nip: string;
  name: string;
  email: string;
  phone: string;
  division: Division;
  position: string;
  contractStatus: ContractStatus;
  joinDate: string;
  endDate?: string;
  shiftId: string;
  basicSalary: number;
  fixedAllowance: number;
  role: Role;
  avatar?: string;
  stopReason?: string;
  stopDate?: string;
}

export interface Shift {
  id: string;
  name: string;
  startTime: string; // e.g. "08:00"
  endTime: string;   // e.g. "17:00"
  lateToleranceMinutes: number;
  latePenaltyRp: number;
  alphaPenaltyRp: number;
}

export type AttendanceStatus = 'Tepat Waktu' | 'Terlambat' | 'Pulang Cepat' | 'Alpha' | 'Cuti' | 'Sakit' | 'Izin';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string; // YYYY-MM-DD
  clockIn?: string; // HH:mm
  clockOut?: string; // HH:mm
  workMode: 'WFO' | 'WFH' | 'Dinas Luar';
  locationNote?: string;
  status: AttendanceStatus;
  lateMinutes: number;
  isCorrected?: boolean;
  correctionReason?: string;
  correctedBy?: string;
}

export type RequestType = 'Cuti' | 'Izin' | 'Sakit' | 'Lembur' | 'Reimbursement';
export type RequestStatus = 'Pending' | 'Disetujui' | 'Ditolak';

export interface RequestItem {
  id: string;
  employeeId: string;
  type: RequestType;
  startDate: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
  durationHours?: number; // for overtime
  durationDays?: number; // for leave
  reason: string;
  reimburseCategory?: string;
  amount?: number;
  referenceNo?: string;
  status: RequestStatus;
  rejectionReason?: string;
  approvedBy?: string;
  createdAt: string;
}

export interface KPIIndicator {
  id: string;
  name: string;
  weight: number; // percentage, sum must be 100
  target: number;
  realization: number;
  selfNote?: string;
}

export type KPIGrade = 'Grade A' | 'Grade B' | 'Grade C' | 'Grade D';

export interface PIPLog {
  week: 1 | 2 | 3 | 4;
  targetWeek: string;
  oneOnOneNotes: string;
  result: 'Lanjut' | 'Progress Baik' | 'Lulus ke Grade C' | 'Rekomendasi SP / Putus Kontrak';
  updatedAt: string;
}

export interface KPIRecord {
  id: string;
  employeeId: string;
  month: string; // YYYY-MM
  indicators: KPIIndicator[];
  totalScore: number; // 0-100
  grade: KPIGrade;
  isFinalized: boolean;
  finalizedAt?: string;
  isPIP: boolean;
  pipStatus?: 'Aktif (30 Hari)' | 'Lulus' | 'Gagal / Putus Kontrak';
  pipLogs: PIPLog[];
}

export type PayrollStatus = 'Draft' | 'Final (Terkunci)' | 'Dibayarkan';

export interface PayrollItem {
  id: string;
  employeeId: string;
  month: string; // YYYY-MM
  basicSalary: number;
  fixedAllowance: number;
  overtimePay: number;
  performanceBonus: number;
  lateDeduction: number;
  bpjsHealth: number;
  bpjsEmployment: number;
  pph21: number;
  netSalary: number;
  status: PayrollStatus;
  generatedAt: string;
  paidAt?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  priority: 'Info' | 'Penting' | 'Mendesak';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  details: string;
}

export interface CashDenomination {
  val100k: number;
  val50k: number;
  val20k: number;
  val10k: number;
  val5k: number;
  val2k: number;
  val1k: number;
  val500: number;
}

export interface CashReconciliation {
  initialCashBalance: number;
  systemCashSales: number;
  systemNonCashSales: number;
  pettyCashOut: number;
  pettyCashNote?: string;
  denominations: CashDenomination;
  actualPhysicalCash: number;
  expectedPhysicalCash: number;
  cashDifference: number;
  differenceStatus: 'KLOP' | 'MINUS' | 'PLUS';
  cashierChronology?: string;
}

export interface StoreSettings {
  cashTolerance: number;
  autoDeductMinus: boolean;
}

export interface OperationalReport {
  id: string;
  employeeId: string;
  date: string; // YYYY-MM-DD
  phase1Opening: {
    photoUrl: string;
    timestamp: string;
    devicesNormal: boolean;
    areaTidy: boolean;
    uniformReady: boolean;
    cashBalanceCorrect: boolean;
  };
  phase2Cleanliness: {
    floorGlassClean: boolean;
    deskWarehouseTidy: boolean;
    restroomGarbageClean: boolean;
    facilityDamageNote?: string;
  };
  phase3Closing: {
    photoUrl: string;
    timestamp: string;
    acOff: boolean;
    lightsOff: boolean;
    waterClosed: boolean;
    cctvSafeLocked: boolean;
  };
  cashReconciliation: CashReconciliation;
  status: 'Menunggu Review' | 'Valid' | 'Temuan Kelalaian';
  violationNote?: string;
  verifiedBy?: string;
}

