import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Employee,
  Shift,
  AttendanceRecord,
  RequestItem,
  KPIRecord,
  PayrollItem,
  Announcement,
  AuditLog,
  OperationalReport,
  StoreSettings,
} from '../types/hris';
import {
  initialEmployees,
  initialShifts,
  generateInitialAttendance,
  initialRequests,
  initialKPIs,
  initialPayrolls,
  initialAnnouncements,
  initialAuditLogs,
  initialOperationalReports,
  initialStoreSettings,
} from '../data/mockData';

interface HRISContextType {
  currentUser: Employee;
  currentRole: 'manager' | 'employee';
  employees: Employee[];
  shifts: Shift[];
  attendance: AttendanceRecord[];
  requests: RequestItem[];
  kpis: KPIRecord[];
  payrolls: PayrollItem[];
  announcements: Announcement[];
  auditLogs: AuditLog[];
  operationalReports: OperationalReport[];
  storeSettings: StoreSettings;
  darkMode: boolean;
  login: (email: string) => boolean;
  logout: () => void;
  switchDemoRole: (email: string) => void;
  toggleDarkMode: () => void;
  clockIn: (workMode: 'WFO' | 'WFH' | 'Dinas Luar', locationNote?: string) => { success: boolean; message: string };
  clockOut: () => { success: boolean; message: string };
  addEmployee: (empData: Omit<Employee, 'id' | 'nip'>) => void;
  updateEmployee: (id: string, empData: Partial<Employee>) => void;
  setEmployeeStatus: (id: string, status: Employee['contractStatus'], stopReason?: string) => void;
  addShift: (shift: Omit<Shift, 'id'>) => void;
  updateShift: (id: string, shift: Partial<Shift>) => void;
  submitRequest: (req: Omit<RequestItem, 'id' | 'status' | 'createdAt'>) => { success: boolean; message: string };
  approveRequest: (reqId: string) => void;
  rejectRequest: (reqId: string, reason: string) => void;
  saveKPI: (kpi: KPIRecord) => { success: boolean; message: string };
  finalizeKPI: (kpiId: string) => void;
  updatePIPLog: (kpiId: string, log: KPIRecord['pipLogs'][0]) => void;
  generatePayroll: (month: string) => { success: boolean; message: string };
  updatePayrollStatus: (payrollId: string, status: PayrollItem['status']) => void;
  addAnnouncement: (ann: Omit<Announcement, 'id' | 'date'>) => void;
  deleteAnnouncement: (id: string) => void;
  submitOperationalReport: (report: Omit<OperationalReport, 'id' | 'status'>) => { success: boolean; message: string };
  verifyOperationalReport: (id: string, status: 'Valid' | 'Temuan Kelalaian', violationNote?: string) => void;
  updateStoreSettings: (settings: Partial<StoreSettings>) => void;
  resetDemoData: () => void;
  exportData: () => string;
  importData: (jsonStr: string) => boolean;
}

const HRISContext = createContext<HRISContextType | undefined>(undefined);

export const HRISProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // LocalStorage state initializers
  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('nusahr_employees');
    return saved ? JSON.parse(saved) : initialEmployees;
  });

  const [shifts, setShifts] = useState<Shift[]>(() => {
    const saved = localStorage.getItem('nusahr_shifts');
    return saved ? JSON.parse(saved) : initialShifts;
  });

  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('nusahr_attendance');
    return saved ? JSON.parse(saved) : generateInitialAttendance();
  });

  const [requests, setRequests] = useState<RequestItem[]>(() => {
    const saved = localStorage.getItem('nusahr_requests');
    return saved ? JSON.parse(saved) : initialRequests;
  });

  const [kpis, setKpis] = useState<KPIRecord[]>(() => {
    const saved = localStorage.getItem('nusahr_kpis');
    return saved ? JSON.parse(saved) : initialKPIs;
  });

  const [payrolls, setPayrolls] = useState<PayrollItem[]>(() => {
    const saved = localStorage.getItem('nusahr_payrolls');
    return saved ? JSON.parse(saved) : initialPayrolls;
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('nusahr_announcements');
    return saved ? JSON.parse(saved) : initialAnnouncements;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('nusahr_auditLogs');
    return saved ? JSON.parse(saved) : initialAuditLogs;
  });

  const [operationalReports, setOperationalReports] = useState<OperationalReport[]>(() => {
    const saved = localStorage.getItem('nusahr_operationalReports');
    return saved ? JSON.parse(saved) : initialOperationalReports;
  });

  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem('nusahr_storeSettings');
    return saved ? JSON.parse(saved) : initialStoreSettings;
  });

  const [currentUser, setCurrentUser] = useState<Employee>(() => {
    const saved = localStorage.getItem('nusahr_current_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      const found = employees.find((e) => e.id === parsed.id);
      if (found) return found;
    }
    return employees[0]; // Default Manager (Dewi)
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('nusahr_dark');
    return saved ? JSON.parse(saved) : false;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('nusahr_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('nusahr_shifts', JSON.stringify(shifts));
  }, [shifts]);

  useEffect(() => {
    localStorage.setItem('nusahr_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('nusahr_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('nusahr_kpis', JSON.stringify(kpis));
  }, [kpis]);

  useEffect(() => {
    localStorage.setItem('nusahr_payrolls', JSON.stringify(payrolls));
  }, [payrolls]);

  useEffect(() => {
    localStorage.setItem('nusahr_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('nusahr_auditLogs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem('nusahr_operationalReports', JSON.stringify(operationalReports));
  }, [operationalReports]);

  useEffect(() => {
    localStorage.setItem('nusahr_storeSettings', JSON.stringify(storeSettings));
  }, [storeSettings]);

  useEffect(() => {
    localStorage.setItem('nusahr_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('nusahr_dark', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const logAudit = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: currentUser.name,
      role: currentUser.role,
      action,
      details,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const login = (email: string): boolean => {
    const emp = employees.find((e) => e.email.toLowerCase() === email.toLowerCase());
    if (!emp) return false;
    if (emp.contractStatus === 'Nonaktif') {
      return false;
    }
    setCurrentUser(emp);
    logAudit('LOGIN_SUCCESS', `Login berhasil sebagai ${emp.name} (${emp.role})`);
    return true;
  };

  const switchDemoRole = (email: string) => {
    const emp = employees.find((e) => e.email.toLowerCase() === email.toLowerCase());
    if (emp) {
      setCurrentUser(emp);
      logAudit('SWITCH_DEMO', `Beralih akun ke ${emp.name}`);
    }
  };

  const logout = () => {
    logAudit('LOGOUT', `${currentUser.name} keluar aplikasi`);
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const todayStr = new Date().toISOString().split('T')[0];

  const clockIn = (workMode: 'WFO' | 'WFH' | 'Dinas Luar', locationNote?: string) => {
    if (currentUser.contractStatus === 'Nonaktif') {
      return { success: false, message: 'Akun nonaktif tidak dapat melakukan absensi.' };
    }

    const existing = attendance.find((a) => a.employeeId === currentUser.id && a.date === todayStr);
    if (existing) {
      if (existing.clockIn) {
        return { success: false, message: 'Anda sudah melakukan Clock-In hari ini (Anti Double-Clock).' };
      }
    }

    const now = new Date();
    const timeStr = now.toTimeString().substring(0, 5);
    const [h, m] = timeStr.split(':').map(Number);
    const totalMinutes = h * 60 + m;

    const shift = shifts.find((s) => s.id === currentUser.shiftId) || shifts[0];
    const [sh, sm] = shift.startTime.split(':').map(Number);
    const shiftTotalMinutes = sh * 60 + sm;

    let status: AttendanceRecord['status'] = 'Tepat Waktu';
    let lateMinutes = 0;

    if (totalMinutes > shiftTotalMinutes + shift.lateToleranceMinutes) {
      status = 'Terlambat';
      lateMinutes = totalMinutes - shiftTotalMinutes;
    }

    const newRecord: AttendanceRecord = {
      id: `att-${currentUser.id}-${todayStr}`,
      employeeId: currentUser.id,
      date: todayStr,
      clockIn: timeStr,
      workMode,
      locationNote: locationNote || (workMode === 'WFO' ? 'Koordinat Kantor Pusat (Radius Valid)' : 'Catatan Mandiri WFH/Dinas'),
      status,
      lateMinutes,
    };

    if (existing) {
      setAttendance((prev) => prev.map((a) => (a.id === existing.id ? { ...a, ...newRecord } : a)));
    } else {
      setAttendance((prev) => [newRecord, ...prev]);
    }

    logAudit('CLOCK_IN', `Clock-In (${workMode}) pukul ${timeStr} - ${status}`);
    return { success: true, message: `Clock-In berhasil pada pukul ${timeStr} (${status})` };
  };

  const clockOut = () => {
    const opReportToday = operationalReports.find((r) => r.employeeId === currentUser.id && r.date === todayStr);
    if (!opReportToday || !opReportToday.phase3Closing) {
      return {
        success: false,
        message: 'Guardrail Anti-Waste: Anda belum mengirim laporan Fase 3 (Closing & Rekonsiliasi Kas) hari ini!',
      };
    }

    const existing = attendance.find((a) => a.employeeId === currentUser.id && a.date === todayStr);
    if (!existing || !existing.clockIn) {
      return { success: false, message: 'Anda belum melakukan Clock-In hari ini.' };
    }
    if (existing.clockOut) {
      return { success: false, message: 'Anda sudah melakukan Clock-Out hari ini.' };
    }

    const now = new Date();
    const timeStr = now.toTimeString().substring(0, 5);

    setAttendance((prev) =>
      prev.map((a) => (a.id === existing.id ? { ...a, clockOut: timeStr } : a))
    );

    logAudit('CLOCK_OUT', `Clock-Out pukul ${timeStr}`);
    return { success: true, message: `Clock-Out berhasil pada pukul ${timeStr}.` };
  };

  const addEmployee = (empData: Omit<Employee, 'id' | 'nip'>) => {
    const nextNipNum = employees.length + 1;
    const nip = `EMP0${nextNipNum < 10 ? '0' + nextNipNum : nextNipNum}`;
    const newEmp: Employee = {
      ...empData,
      id: `emp-${Date.now()}`,
      nip,
    };
    setEmployees((prev) => [...prev, newEmp]);
    logAudit('TAMBAH_KARYAWAN', `Menambahkan karyawan baru: ${newEmp.name} (${nip})`);
  };

  const updateEmployee = (id: string, empData: Partial<Employee>) => {
    setEmployees((prev) => prev.map((e) => (e.id === id ? { ...e, ...empData } : e)));
    logAudit('UPDATE_KARYAWAN', `Memperbarui data karyawan ID: ${id}`);
  };

  const setEmployeeStatus = (id: string, status: Employee['contractStatus'], stopReason?: string) => {
    setEmployees((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              ...e,
              contractStatus: status,
              stopReason: stopReason || e.stopReason,
              stopDate: status === 'Nonaktif' ? todayStr : undefined,
            }
          : e
      )
    );
    logAudit('UBAH_STATUS_KARYAWAN', `Mengubah status karyawan ID ${id} menjadi ${status}`);
  };

  const addShift = (shiftData: Omit<Shift, 'id'>) => {
    const newShift: Shift = {
      ...shiftData,
      id: `shift-${Date.now()}`,
    };
    setShifts((prev) => [...prev, newShift]);
    logAudit('TAMBAH_SHIFT', `Membuat shift baru: ${newShift.name}`);
  };

  const updateShift = (id: string, shiftData: Partial<Shift>) => {
    setShifts((prev) => prev.map((s) => (s.id === id ? { ...s, ...shiftData } : s)));
    logAudit('UPDATE_SHIFT', `Memperbarui shift ID: ${id}`);
  };

  const submitRequest = (reqData: Omit<RequestItem, 'id' | 'status' | 'createdAt'>) => {
    if (reqData.type === 'Cuti') {
      const currentYear = new Date().getFullYear();
      const userLeaves = requests.filter(
        (r) =>
          r.employeeId === reqData.employeeId &&
          r.type === 'Cuti' &&
          r.status === 'Disetujui' &&
          r.startDate.startsWith(String(currentYear))
      );
      const usedDays = userLeaves.reduce((sum, r) => sum + (r.durationDays || 1), 0);
      const requestedDays = reqData.durationDays || 1;
      if (usedDays + requestedDays > 12) {
        return {
          success: false,
          message: `Gagal: Kuota cuti tahunan tidak cukup. Sisa kuota: ${Math.max(0, 12 - usedDays)} hari.`,
        };
      }
    }

    if (reqData.type === 'Lembur') {
      const conflict = requests.find(
        (r) =>
          r.employeeId === reqData.employeeId &&
          (r.type === 'Cuti' || r.type === 'Sakit') &&
          r.status === 'Disetujui' &&
          reqData.startDate >= r.startDate &&
          reqData.startDate <= (r.endDate || r.startDate)
      );
      if (conflict) {
        return {
          success: false,
          message: 'Gagal: Tanggal lembur bertabrakan dengan jadwal Cuti atau Sakit yang disetujui.',
        };
      }
    }

    const newReq: RequestItem = {
      ...reqData,
      id: `req-${Date.now()}`,
      status: 'Pending',
      createdAt: todayStr,
    };

    setRequests((prev) => [newReq, ...prev]);
    logAudit('AJUKAN_PERMINTAAN', `Mengajukan ${reqData.type} oleh ${currentUser.name}`);
    return { success: true, message: `Pengajuan ${reqData.type} berhasil dikirim dan menunggu approval.` };
  };

  const approveRequest = (reqId: string) => {
    const req = requests.find((r) => r.id === reqId);
    if (!req) return;

    setRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'Disetujui', approvedBy: currentUser.name } : r))
    );

    if (req.type === 'Cuti' || req.type === 'Sakit' || req.type === 'Izin') {
      const attStatus = req.type === 'Cuti' ? 'Cuti' : req.type === 'Sakit' ? 'Sakit' : 'Izin';
      const attRecord: AttendanceRecord = {
        id: `att-req-${req.id}`,
        employeeId: req.employeeId,
        date: req.startDate,
        status: attStatus,
        workMode: 'WFO',
        lateMinutes: 0,
        locationNote: `Pengajuan ${req.type} disetujui`,
      };
      setAttendance((prev) => [attRecord, ...prev]);
    }

    logAudit('SETUJUI_PERMINTAAN', `Menyetujui pengajuan ${req.type} (ID: ${reqId})`);
  };

  const rejectRequest = (reqId: string, reason: string) => {
    const req = requests.find((r) => r.id === reqId);
    if (!req) return;

    setRequests((prev) =>
      prev.map((r) =>
        r.id === reqId ? { ...r, status: 'Ditolak', rejectionReason: reason, approvedBy: currentUser.name } : r
      )
    );
    logAudit('TOLAK_PERMINTAAN', `Menolak pengajuan ${req.type} (ID: ${reqId}). Alasan: ${reason}`);
  };

  const saveKPI = (kpiData: KPIRecord) => {
    let indicators = [...kpiData.indicators];
    
    // Indicator 1: Kepatuhan SOP & Operasional
    const opIndName = 'Kepatuhan SOP & Operasional Harian';
    const empOps = operationalReports.filter(
      (r) => r.employeeId === kpiData.employeeId && r.date.startsWith(kpiData.month)
    );
    const validCount = empOps.filter((r) => r.status === 'Valid').length;
    const violationCount = empOps.filter((r) => r.status === 'Temuan Kelalaian').length;
    let opRealization = 100;
    if (empOps.length > 0) {
      const baseScore = (validCount / empOps.length) * 100;
      opRealization = Math.max(0, baseScore - violationCount * 15);
    }

    const existingOpIndex = indicators.findIndex((i) => i.name === opIndName);
    if (existingOpIndex >= 0) {
      indicators[existingOpIndex].realization = opRealization;
    } else {
      indicators.push({
        id: `ind-op-${Date.now()}`,
        name: opIndName,
        weight: 10,
        target: 100,
        realization: opRealization,
      });
    }

    // Indicator 2: Ketelitian & Akurasi Kas
    const cashIndName = 'Ketelitian & Akurasi Kas';
    let cashRealization = 100;
    if (empOps.length > 0) {
      const outOfTolerance = empOps.filter(
        (r) => Math.abs(r.cashReconciliation?.cashDifference ?? 0) > storeSettings.cashTolerance
      ).length;
      cashRealization = Math.max(0, 100 - outOfTolerance * 15);
    }

    const existingCashIndex = indicators.findIndex((i) => i.name === cashIndName);
    if (existingCashIndex >= 0) {
      indicators[existingCashIndex].realization = cashRealization;
    } else {
      indicators.push({
        id: `ind-cash-${Date.now()}`,
        name: cashIndName,
        weight: 10,
        target: 100,
        realization: cashRealization,
      });
    }

    const totalWeight = indicators.reduce((sum, ind) => sum + ind.weight, 0);
    if (totalWeight !== 100) {
      return { success: false, message: `Total bobot indikator harus tepat 100% (saat ini ${totalWeight}%).` };
    }

    let scoreSum = 0;
    indicators.forEach((ind) => {
      const realizationCapped = Math.min(ind.realization, ind.target * 1.2);
      const indScore = (realizationCapped / ind.target) * ind.weight;
      scoreSum += indScore;
    });

    const totalScore = Math.min(100, Math.round(scoreSum * 100) / 100);
    let grade: KPIRecord['grade'] = 'Grade A';
    if (totalScore < 60) grade = 'Grade D';
    else if (totalScore < 75) grade = 'Grade C';
    else if (totalScore < 90) grade = 'Grade B';

    const isPIP = grade === 'Grade D';

    const enriched: KPIRecord = {
      ...kpiData,
      indicators,
      totalScore,
      grade,
      isPIP,
      pipStatus: isPIP ? 'Aktif (30 Hari)' : undefined,
      pipLogs: isPIP && kpiData.pipLogs.length === 0 ? [
        {
          week: 1,
          targetWeek: 'Peningkatan capaian indikator utama ke standar minimum 60.',
          oneOnOneNotes: 'Memulai masa pembinaan 30 hari.',
          result: 'Lanjut',
          updatedAt: todayStr,
        }
      ] : kpiData.pipLogs,
    };

    setKpis((prev) => {
      const idx = prev.findIndex((k) => k.id === enriched.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = enriched;
        return copy;
      }
      return [...prev, enriched];
    });

    logAudit('SIMPAN_KPI', `Menyimpan KPI karyawan ${kpiData.employeeId} - Skor: ${totalScore} (${grade})`);
    return { success: true, message: `KPI berhasil disimpan (Termasuk akurasi kas). Skor akhir: ${totalScore} (${grade})` };
  };

  const finalizeKPI = (kpiId: string) => {
    setKpis((prev) =>
      prev.map((k) =>
        k.id === kpiId
          ? {
              ...k,
              isFinalized: true,
              finalizedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
            }
          : k
      )
    );
    logAudit('FINALISASI_KPI', `Memfinalisasi KPI ID: ${kpiId}`);
  };

  const updatePIPLog = (kpiId: string, newLog: KPIRecord['pipLogs'][0]) => {
    setKpis((prev) =>
      prev.map((k) => {
        if (k.id !== kpiId) return k;
        const existingLogs = k.pipLogs.filter((l) => l.week !== newLog.week);
        const updatedLogs = [...existingLogs, newLog].sort((a, b) => a.week - b.week);
        const isGraduated = newLog.result === 'Lulus ke Grade C';
        return {
          ...k,
          pipLogs: updatedLogs,
          pipStatus: isGraduated ? 'Lulus' : 'Aktif (30 Hari)',
          grade: isGraduated ? 'Grade C' : k.grade,
          isPIP: !isGraduated,
        };
      })
    );
    logAudit('UPDATE_PIP', `Memperbarui log PIP Minggu ke-${newLog.week} untuk KPI ID: ${kpiId}`);
  };

  const generatePayroll = (month: string) => {
    const newPayrolls: PayrollItem[] = [];

    employees
      .filter((e) => e.contractStatus !== 'Nonaktif')
      .forEach((emp) => {
        const existing = payrolls.find((p) => p.employeeId === emp.id && p.month === month);
        if (existing && existing.status !== 'Draft') return;

        const empRequests = requests.filter(
          (r) =>
            r.employeeId === emp.id &&
            r.type === 'Lembur' &&
            r.status === 'Disetujui' &&
            r.startDate.startsWith(month)
        );
        const totalOvertimeHours = empRequests.reduce((sum, r) => sum + (r.durationHours || 0), 0);
        const overtimePay = totalOvertimeHours * 50000;

        const empKpi = kpis.find((k) => k.employeeId === emp.id && k.month === month);
        let performanceBonus = 0;
        if (empKpi && empKpi.isFinalized && empKpi.totalScore >= 75) {
          performanceBonus = Math.round(emp.basicSalary * 0.15);
        }

        const empAtt = attendance.filter(
          (a) => a.employeeId === emp.id && a.date.startsWith(month) && a.status === 'Terlambat'
        );
        const lateDeduction = empAtt.length * 25000;

        // Cash Minus Deduction calculation if autoDeductMinus is true
        let cashMinusDeduction = 0;
        if (storeSettings.autoDeductMinus) {
          const empOps = operationalReports.filter(
            (r) =>
              r.employeeId === emp.id &&
              r.date.startsWith(month) &&
              r.cashReconciliation?.differenceStatus === 'MINUS'
          );
          empOps.forEach((op) => {
            const diff = Math.abs(op.cashReconciliation?.cashDifference ?? 0);
            if (diff > storeSettings.cashTolerance) {
              cashMinusDeduction += diff;
            }
          });
        }

        const bpjsHealth = Math.round(emp.basicSalary * 0.01);
        const bpjsEmployment = Math.round(emp.basicSalary * 0.02);
        const pph21 = Math.round(emp.basicSalary * 0.05);

        const gross = emp.basicSalary + emp.fixedAllowance + overtimePay + performanceBonus;
        const deductions = lateDeduction + cashMinusDeduction + bpjsHealth + bpjsEmployment + pph21;
        const netSalary = Math.max(0, gross - deductions);

        const item: PayrollItem = {
          id: `pay-${month}-${emp.id}`,
          employeeId: emp.id,
          month,
          basicSalary: emp.basicSalary,
          fixedAllowance: emp.fixedAllowance,
          overtimePay,
          performanceBonus,
          lateDeduction: lateDeduction + cashMinusDeduction, // combined in deduction display
          bpjsHealth,
          bpjsEmployment,
          pph21,
          netSalary,
          status: 'Draft',
          generatedAt: todayStr,
        };
        newPayrolls.push(item);
      });

    setPayrolls((prev) => {
      const filtered = prev.filter((p) => p.month !== month || p.status !== 'Draft');
      return [...filtered, ...newPayrolls];
    });

    logAudit('GENERATE_PAYROLL', `Generate payroll massal untuk periode ${month} (Termasuk Potongan Selisih Kas)`);
    return { success: true, message: `Payroll periode ${month} berhasil digenerate (${newPayrolls.length} karyawan).` };
  };

  const updatePayrollStatus = (payrollId: string, status: PayrollItem['status']) => {
    setPayrolls((prev) =>
      prev.map((p) =>
        p.id === payrollId ? { ...p, status, paidAt: status === 'Dibayarkan' ? todayStr : p.paidAt } : p
      )
    );
    logAudit('UPDATE_PAYROLL', `Mengubah status payroll ID ${payrollId} menjadi ${status}`);
  };

  const addAnnouncement = (annData: Omit<Announcement, 'id' | 'date'>) => {
    const newAnn: Announcement = {
      ...annData,
      id: `ann-${Date.now()}`,
      date: todayStr,
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
    logAudit('TAMBAH_PENGUMUMAN', `Membuat pengumuman: ${newAnn.title}`);
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    logAudit('HAPUS_PENGUMUMAN', `Menghapus pengumuman ID: ${id}`);
  };

  const submitOperationalReport = (reportData: Omit<OperationalReport, 'id' | 'status'>) => {
    const newReport: OperationalReport = {
      ...reportData,
      id: `op-${Date.now()}`,
      status: 'Menunggu Review',
    };
    setOperationalReports((prev) => [
      newReport,
      ...prev.filter((r) => !(r.employeeId === reportData.employeeId && r.date === reportData.date)),
    ]);
    logAudit('SUBMIT_OPERASIONAL', `Mengirim laporan closing & rekonsiliasi kas tanggal ${reportData.date}`);
    return { success: true, message: 'Laporan closing & rekonsiliasi kas berhasil dikirim.' };
  };

  const verifyOperationalReport = (id: string, status: 'Valid' | 'Temuan Kelalaian', violationNote?: string) => {
    setOperationalReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status, violationNote: violationNote || r.violationNote, verifiedBy: currentUser.name } : r))
    );
    logAudit('VERIFIKASI_OPERASIONAL', `Memverifikasi laporan operasional ID ${id} dengan status: ${status}`);
  };

  const updateStoreSettings = (newSettings: Partial<StoreSettings>) => {
    setStoreSettings((prev) => ({ ...prev, ...newSettings }));
    logAudit('UPDATE_SETTINGS', 'Memperbarui kebijakan toleransi & pemotongan selisih kas toko');
  };

  const resetDemoData = () => {
    setEmployees(initialEmployees);
    setShifts(initialShifts);
    setAttendance(generateInitialAttendance());
    setRequests(initialRequests);
    setKpis(initialKPIs);
    setPayrolls(initialPayrolls);
    setAnnouncements(initialAnnouncements);
    setAuditLogs(initialAuditLogs);
    setOperationalReports(initialOperationalReports);
    setStoreSettings(initialStoreSettings);
    setCurrentUser(initialEmployees[0]);
    localStorage.clear();
    logAudit('RESET_DEMO', 'Mereset seluruh data ke state demo awal');
  };

  const exportData = (): string => {
    const backup = {
      employees,
      shifts,
      attendance,
      requests,
      kpis,
      payrolls,
      announcements,
      auditLogs,
      operationalReports,
      storeSettings,
    };
    return JSON.stringify(backup, null, 2);
  };

  const importData = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.employees) setEmployees(data.employees);
      if (data.shifts) setShifts(data.shifts);
      if (data.attendance) setAttendance(data.attendance);
      if (data.requests) setRequests(data.requests);
      if (data.kpis) setKpis(data.kpis);
      if (data.payrolls) setPayrolls(data.payrolls);
      if (data.announcements) setAnnouncements(data.announcements);
      if (data.auditLogs) setAuditLogs(data.auditLogs);
      if (data.operationalReports) setOperationalReports(data.operationalReports);
      if (data.storeSettings) setStoreSettings(data.storeSettings);
      logAudit('IMPORT_DATA', 'Berhasil melakukan import backup data JSON');
      return true;
    } catch {
      return false;
    }
  };

  return (
    <HRISContext.Provider
      value={{
        currentUser,
        currentRole: currentUser.role,
        employees,
        shifts,
        attendance,
        requests,
        kpis,
        payrolls,
        announcements,
        auditLogs,
        operationalReports,
        storeSettings,
        darkMode,
        login,
        logout,
        switchDemoRole,
        toggleDarkMode,
        clockIn,
        clockOut,
        addEmployee,
        updateEmployee,
        setEmployeeStatus,
        addShift,
        updateShift,
        submitRequest,
        approveRequest,
        rejectRequest,
        saveKPI,
        finalizeKPI,
        updatePIPLog,
        generatePayroll,
        updatePayrollStatus,
        addAnnouncement,
        deleteAnnouncement,
        submitOperationalReport,
        verifyOperationalReport,
        updateStoreSettings,
        resetDemoData,
        exportData,
        importData,
      }}
    >
      {children}
    </HRISContext.Provider>
  );
};

export const useHRIS = () => {
  const context = useContext(HRISContext);
  if (!context) {
    throw new Error('useHRIS must be used within an HRISProvider');
  }
  return context;
};
