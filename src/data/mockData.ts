import { Employee, Shift, AttendanceRecord, RequestItem, KPIRecord, PayrollItem, Announcement, AuditLog, OperationalReport } from '../types/hris';

export const initialShifts: Shift[] = [
  {
    id: 'shift-1',
    name: 'Reguler (08:00 - 17:00)',
    startTime: '08:00',
    endTime: '17:00',
    lateToleranceMinutes: 15,
    latePenaltyRp: 25000,
    alphaPenaltyRp: 150000,
  },
  {
    id: 'shift-2',
    name: 'Shift Pagi (07:00 - 15:00)',
    startTime: '07:00',
    endTime: '15:00',
    lateToleranceMinutes: 10,
    latePenaltyRp: 20000,
    alphaPenaltyRp: 150000,
  },
  {
    id: 'shift-3',
    name: 'Shift Siang (15:00 - 23:00)',
    startTime: '15:00',
    endTime: '23:00',
    lateToleranceMinutes: 10,
    latePenaltyRp: 20000,
    alphaPenaltyRp: 150000,
  },
];

export const initialEmployees: Employee[] = [
  {
    id: 'emp-1',
    nip: 'HR001',
    name: 'Dewi Lestari, S.Psi',
    email: 'manager@nusahr.id',
    phone: '081234567890',
    division: 'Operasional',
    position: 'HR Manager & VP Operasional',
    contractStatus: 'PKWTT (Tetap)',
    joinDate: '2021-03-01',
    shiftId: 'shift-1',
    basicSalary: 12500000,
    fixedAllowance: 3500000,
    role: 'manager',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'emp-2',
    nip: 'EMP002',
    name: 'Budi Santoso',
    email: 'budi@nusahr.id',
    phone: '081398765432',
    division: 'IT',
    position: 'Senior Fullstack Engineer',
    contractStatus: 'PKWTT (Tetap)',
    joinDate: '2022-06-15',
    shiftId: 'shift-1',
    basicSalary: 9500000,
    fixedAllowance: 2000000,
    role: 'employee',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'emp-3',
    nip: 'EMP003',
    name: 'Siti Rahmawati',
    email: 'siti@nusahr.id',
    phone: '081211223344',
    division: 'Marketing',
    position: 'Digital Marketing Specialist',
    contractStatus: 'PKWT (Kontrak)',
    joinDate: '2023-01-10',
    endDate: '2026-12-31',
    shiftId: 'shift-1',
    basicSalary: 6000000,
    fixedAllowance: 1200000,
    role: 'employee',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'emp-4',
    nip: 'EMP004',
    name: 'Ahmad Fauzi',
    email: 'ahmad@nusahr.id',
    phone: '081888999111',
    division: 'Keuangan',
    position: 'Financial Analyst',
    contractStatus: 'PKWTT (Tetap)',
    joinDate: '2021-11-20',
    shiftId: 'shift-1',
    basicSalary: 8500000,
    fixedAllowance: 1800000,
    role: 'employee',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'emp-5',
    nip: 'EMP005',
    name: 'Rina Wati',
    email: 'rina@nusahr.id',
    phone: '085611223344',
    division: 'Produksi',
    position: 'Quality Assurance Lead',
    contractStatus: 'PKWTT (Tetap)',
    joinDate: '2020-08-15',
    shiftId: 'shift-2',
    basicSalary: 7500000,
    fixedAllowance: 1500000,
    role: 'employee',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'emp-6',
    nip: 'EMP006',
    name: 'Eko Prasetyo',
    email: 'eko@nusahr.id',
    phone: '081333444555',
    division: 'IT',
    position: 'DevOps Engineer',
    contractStatus: 'Probation',
    joinDate: '2026-11-01',
    endDate: '2027-05-01',
    shiftId: 'shift-1',
    basicSalary: 8000000,
    fixedAllowance: 1500000,
    role: 'employee',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'emp-7',
    nip: 'EMP007',
    name: 'Maya Puspita',
    email: 'maya@nusahr.id',
    phone: '087899887766',
    division: 'Marketing',
    position: 'Content Strategist',
    contractStatus: 'PKWT (Kontrak)',
    joinDate: '2024-02-01',
    endDate: '2027-02-01',
    shiftId: 'shift-1',
    basicSalary: 6500000,
    fixedAllowance: 1200000,
    role: 'employee',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'emp-8',
    nip: 'EMP008',
    name: 'Joko Widodo',
    email: 'joko@nusahr.id',
    phone: '081255667788',
    division: 'Operasional',
    position: 'Logistics Supervisor',
    contractStatus: 'PKWTT (Tetap)',
    joinDate: '2019-05-10',
    shiftId: 'shift-3',
    basicSalary: 7000000,
    fixedAllowance: 1600000,
    role: 'employee',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'emp-9',
    nip: 'EMP009',
    name: 'Linda Kusuma',
    email: 'linda@nusahr.id',
    phone: '081999888777',
    division: 'Keuangan',
    position: 'Tax Accountant',
    contractStatus: 'PKWT (Kontrak)',
    joinDate: '2023-08-01',
    endDate: '2027-01-15',
    shiftId: 'shift-1',
    basicSalary: 7200000,
    fixedAllowance: 1400000,
    role: 'employee',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'emp-10',
    nip: 'EMP010',
    name: 'Hendra Gunawan',
    email: 'hendra@nusahr.id',
    phone: '081122334455',
    division: 'Produksi',
    position: 'Machine Operator',
    contractStatus: 'PKWTT (Tetap)',
    joinDate: '2018-01-12',
    shiftId: 'shift-2',
    basicSalary: 5500000,
    fixedAllowance: 1000000,
    role: 'employee',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
  },
];

// Generate recent attendance records for the last 14 days
const today = new Date();
export const generateInitialAttendance = (): AttendanceRecord[] => {
  const records: AttendanceRecord[] = [];
  initialEmployees.forEach((emp) => {
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayOfWeek = d.getDay();
      
      // Skip weekends for some, but keep some shifts
      if (dayOfWeek === 0) continue; // Sunday off

      let status: AttendanceRecord['status'] = 'Tepat Waktu';
      let clockIn: string | undefined = '07:55';
      let clockOut: string | undefined = '17:02';
      let lateMinutes = 0;

      if (emp.id === 'emp-3' && i === 3) {
        status = 'Terlambat';
        clockIn = '08:45';
        lateMinutes = 45;
      } else if (emp.id === 'emp-3' && (i === 1 || i === 2)) {
        status = 'Terlambat';
        clockIn = '08:30';
        lateMinutes = 30;
      } else if (i === 5 && emp.id === 'emp-8') {
        status = 'Alpha';
        clockIn = undefined;
        clockOut = undefined;
      }

      records.push({
        id: `att-${emp.id}-${dateStr}`,
        employeeId: emp.id,
        date: dateStr,
        clockIn: clockIn,
        clockOut: clockOut,
        workMode: i % 3 === 0 ? 'WFH' : 'WFO',
        locationNote: i % 3 === 0 ? 'Work from home - Selesai task sprint' : 'Kantor Pusat Sudirman',
        status,
        lateMinutes,
      });
    }
  });
  return records;
};

export const initialRequests: RequestItem[] = [
  {
    id: 'req-1',
    employeeId: 'emp-2',
    type: 'Cuti',
    startDate: '2026-12-20',
    endDate: '2026-12-22',
    durationDays: 3,
    reason: 'Acara keluarga besar di Yogyakarta',
    status: 'Disetujui',
    approvedBy: 'Dewi Lestari, S.Psi',
    createdAt: '2026-12-01',
  },
  {
    id: 'req-2',
    employeeId: 'emp-3',
    type: 'Lembur',
    startDate: '2026-12-05',
    startTime: '17:30',
    endTime: '21:30',
    durationHours: 4,
    reason: 'Finalisasi campaign Year-End Sale 2026',
    status: 'Pending',
    createdAt: '2026-12-05',
  },
  {
    id: 'req-3',
    employeeId: 'emp-4',
    type: 'Reimbursement',
    startDate: '2026-12-04',
    reimburseCategory: 'Transport Klien',
    amount: 350000,
    referenceNo: 'INV-TAXI-8821',
    reason: 'Kunjungan audit perpajakan ke klien di SCBD',
    status: 'Disetujui',
    approvedBy: 'Dewi Lestari, S.Psi',
    createdAt: '2026-12-04',
  },
  {
    id: 'req-4',
    employeeId: 'emp-3',
    type: 'Cuti',
    startDate: '2026-12-10',
    endDate: '2026-12-11',
    durationDays: 2,
    reason: 'Keperluan mendesak',
    status: 'Pending',
    createdAt: '2026-12-06',
  },
];

export const initialKPIs: KPIRecord[] = [
  {
    id: 'kpi-emp-2',
    employeeId: 'emp-2',
    month: '2026-11',
    indicators: [
      { id: 'ind-1', name: 'Velocity Sprint & Code Quality', weight: 40, target: 95, realization: 96 },
      { id: 'ind-2', name: 'Zero Critical Bugs in Production', weight: 30, target: 100, realization: 100 },
      { id: 'ind-3', name: 'Dokumentasi API & Code Review', weight: 30, target: 90, realization: 85 },
    ],
    totalScore: 94.5,
    grade: 'Grade A',
    isFinalized: true,
    finalizedAt: '2026-12-01 10:30',
    isPIP: false,
    pipLogs: [],
  },
  {
    id: 'kpi-emp-3',
    employeeId: 'emp-3',
    month: '2026-11',
    indicators: [
      { id: 'ind-s1', name: 'Lead Generation Conversion Rate', weight: 40, target: 15, realization: 8 },
      { id: 'ind-s2', name: 'Social Media Engagement Growth', weight: 30, target: 20, realization: 10 },
      { id: 'ind-s3', name: 'Ketepatan Waktu Pelaporan Konten', weight: 30, target: 100, realization: 60 },
    ],
    totalScore: 54,
    grade: 'Grade D',
    isFinalized: true,
    finalizedAt: '2026-12-01 11:00',
    isPIP: true,
    pipStatus: 'Aktif (30 Hari)',
    pipLogs: [
      {
        week: 1,
        targetWeek: 'Peningkatan daily target lead conversion dari 5% ke 10% dan disiplin jam masuk.',
        oneOnOneNotes: 'Siti menunjukkan kendala fokus pagi hari dan manajemen waktu. Telah diberikan coaching session tentang teknik content calendar.',
        result: 'Lanjut',
        updatedAt: '2026-12-05',
      },
    ],
  },
  {
    id: 'kpi-emp-4',
    employeeId: 'emp-4',
    month: '2026-11',
    indicators: [
      { id: 'ind-f1', name: 'Ketepatan Laporan Keuangan Bulanan', weight: 50, target: 100, realization: 100 },
      { id: 'ind-f2', name: 'Efisiensi Anggaran Operasional', weight: 50, target: 90, realization: 88 },
    ],
    totalScore: 94,
    grade: 'Grade A',
    isFinalized: true,
    finalizedAt: '2026-12-01 09:15',
    isPIP: false,
    pipLogs: [],
  },
];

export const initialPayrolls: PayrollItem[] = [
  {
    id: 'pay-2026-11-emp-2',
    employeeId: 'emp-2',
    month: '2026-11',
    basicSalary: 9500000,
    fixedAllowance: 2000000,
    overtimePay: 450000,
    performanceBonus: 1500000,
    lateDeduction: 0,
    bpjsHealth: 150000,
    bpjsEmployment: 200000,
    pph21: 350000,
    netSalary: 12350000,
    status: 'Dibayarkan',
    generatedAt: '2026-11-28',
    paidAt: '2026-11-30',
  },
  {
    id: 'pay-2026-11-emp-3',
    employeeId: 'emp-3',
    month: '2026-11',
    basicSalary: 6000000,
    fixedAllowance: 1200000,
    overtimePay: 0,
    performanceBonus: 0, // Grade D frozen bonus
    lateDeduction: 75000,
    bpjsHealth: 100000,
    bpjsEmployment: 150000,
    pph21: 150000,
    netSalary: 6725000,
    status: 'Dibayarkan',
    generatedAt: '2026-11-28',
    paidAt: '2026-11-30',
  },
];

export const initialAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Kebijakan Jam Kerja Periode Libur Natal & Tahun Baru 2027',
    content: 'Diberitahukan kepada seluruh karyawan NusaHR bahwa operasional kantor tetap berjalan dengan sistem piket dan WFH bergilir mulai 23 Desember 2026 hingga 2 Januari 2027. Pastikan pengajuan cuti sudah dikoordinasikan.',
    author: 'Dewi Lestari (HR Manager)',
    date: '2026-12-05',
    priority: 'Penting',
  },
  {
    id: 'ann-2',
    title: 'Sosialisasi Penilaian Kinerja & Finalisasi KPI Q4',
    content: 'Batas akhir pengisian self-assessment KPI Q4 bagi seluruh karyawan adalah tanggal 20 Desember 2026. Manager divisi diharapkan segera melakukan verifikasi.',
    author: 'Tim HRD NusaHR',
    date: '2026-12-02',
    priority: 'Info',
  },
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-12-05 08:30:12',
    actor: 'Dewi Lestari, S.Psi',
    role: 'manager',
    action: 'SETUJUI_PENGAJUAN',
    details: 'Menyetujui cuti karyawan Budi Santoso (3 hari)',
  },
  {
    id: 'log-2',
    timestamp: '2026-12-01 10:30:00',
    actor: 'Dewi Lestari, S.Psi',
    role: 'manager',
    action: 'FINALISASI_KPI',
    details: 'Memfinalisasi nilai KPI Budi Santoso (Grade A) & Siti Rahmawati (Grade D - PIP Aktif)',
  },
];

export const initialStoreSettings = {
  cashTolerance: 2000,
  autoDeductMinus: true,
};

export const initialOperationalReports: OperationalReport[] = [
  {
    id: 'op-1',
    employeeId: 'emp-2',
    date: '2026-12-07',
    phase1Opening: {
      photoUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&auto=format&fit=crop&q=80',
      timestamp: '2026-12-07 07:50:12',
      devicesNormal: true,
      areaTidy: true,
      uniformReady: true,
      cashBalanceCorrect: true,
    },
    phase2Cleanliness: {
      floorGlassClean: true,
      deskWarehouseTidy: true,
      restroomGarbageClean: true,
      facilityDamageNote: '',
    },
    phase3Closing: {
      photoUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&auto=format&fit=crop&q=80',
      timestamp: '2026-12-07 17:15:00',
      acOff: true,
      lightsOff: true,
      waterClosed: true,
      cctvSafeLocked: true,
    },
    cashReconciliation: {
      initialCashBalance: 1500000,
      systemCashSales: 2500000,
      systemNonCashSales: 4200000,
      pettyCashOut: 50000,
      pettyCashNote: 'Pembelian konsumsi kurir',
      denominations: { val100k: 30, val50k: 6, val20k: 5, val10k: 4, val5k: 2, val2k: 0, val1k: 0, val500: 0 },
      actualPhysicalCash: 3950000,
      expectedPhysicalCash: 3950000,
      cashDifference: 0,
      differenceStatus: 'KLOP',
      cashierChronology: 'Kas klop sesuai perhitungan sistem.',
    },
    status: 'Valid',
    verifiedBy: 'Dewi Lestari, S.Psi',
  },
  {
    id: 'op-2',
    employeeId: 'emp-3',
    date: '2026-12-06',
    phase1Opening: {
      photoUrl: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&auto=format&fit=crop&q=80',
      timestamp: '2026-12-06 08:25:40',
      devicesNormal: true,
      areaTidy: false,
      uniformReady: true,
      cashBalanceCorrect: true,
    },
    phase2Cleanliness: {
      floorGlassClean: true,
      deskWarehouseTidy: false,
      restroomGarbageClean: true,
      facilityDamageNote: 'AC Meeting Room bocor ringan',
    },
    phase3Closing: {
      photoUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&auto=format&fit=crop&q=80',
      timestamp: '2026-12-06 17:05:00',
      acOff: false,
      lightsOff: true,
      waterClosed: true,
      cctvSafeLocked: true,
    },
    cashReconciliation: {
      initialCashBalance: 1500000,
      systemCashSales: 3000000,
      systemNonCashSales: 1500000,
      pettyCashOut: 100000,
      pettyCashNote: 'Beli ATK mendadak',
      denominations: { val100k: 40, val50k: 2, val20k: 2, val10k: 1, val5k: 0, val2k: 0, val1k: 0, val500: 0 },
      actualPhysicalCash: 4300000,
      expectedPhysicalCash: 4400000,
      cashDifference: -100000,
      differenceStatus: 'MINUS',
      cashierChronology: 'Kurang kembalian saat melayani pelanggan jam 14:00 karena terburu-buru.',
    },
    status: 'Temuan Kelalaian',
    violationNote: 'Selisih minus kas Rp 100.000 melewati batas toleransi dan AC lantai 2 lupa dimatikan.',
    verifiedBy: 'Dewi Lestari, S.Psi',
  },
  {
    id: 'op-3',
    employeeId: 'emp-5',
    date: '2026-12-05',
    phase1Opening: {
      photoUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&auto=format&fit=crop&q=80',
      timestamp: '2026-12-05 07:45:00',
      devicesNormal: true,
      areaTidy: true,
      uniformReady: true,
      cashBalanceCorrect: true,
    },
    phase2Cleanliness: {
      floorGlassClean: true,
      deskWarehouseTidy: true,
      restroomGarbageClean: true,
      facilityDamageNote: '',
    },
    phase3Closing: {
      photoUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&auto=format&fit=crop&q=80',
      timestamp: '2026-12-05 17:00:00',
      acOff: true,
      lightsOff: true,
      waterClosed: true,
      cctvSafeLocked: true,
    },
    cashReconciliation: {
      initialCashBalance: 1500000,
      systemCashSales: 2000000,
      systemNonCashSales: 1000000,
      pettyCashOut: 0,
      denominations: { val100k: 35, val50k: 4, val20k: 3, val10k: 0, val5k: 0, val2k: 0, val1k: 0, val500: 0 },
      actualPhysicalCash: 3510000,
      expectedPhysicalCash: 3500000,
      cashDifference: 10000,
      differenceStatus: 'PLUS',
      cashierChronology: 'Ada kelebihan uang tip/kembalian pelanggan yang tidak diambil.',
    },
    status: 'Valid',
    verifiedBy: 'Dewi Lestari, S.Psi',
  },
];

