import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import { PayrollItem } from '../types/hris';
import {
  DollarSign,
  Printer,
  Lock,
  CheckCircle2,
  Sparkles,
  Search,
  FileText,
  Shield,
  ArrowRight,
} from 'lucide-react';

export const PayrollView: React.FC = () => {
  const { payrolls, employees, currentRole, currentUser, generatePayroll, updatePayrollStatus } = useHRIS();

  const [selectedMonth, setSelectedMonth] = useState('2026-11');
  const [selectedPayroll, setSelectedPayroll] = useState<PayrollItem | null>(null);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleGenerate = () => {
    const res = generatePayroll(selectedMonth);
    setMsg({ type: res.success ? 'success' : 'error', text: res.message });
  };

  const filteredPayrolls = payrolls.filter((p) => {
    if (currentRole === 'employee' && p.employeeId !== currentUser.id) return false;
    return p.month === selectedMonth;
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Penggajian Terintegrasi (Payroll)</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Zero-Reentry Otomatis • State Machine (`Draft` → `Final` → `Dibayarkan`) & Slip Gaji Resmi
          </p>
        </div>

        {currentRole === 'manager' && (
          <div className="flex items-center gap-3">
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white"
            />
            <button
              onClick={handleGenerate}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 cursor-pointer transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>1-Click Generate Payroll</span>
            </button>
          </div>
        )}
      </div>

      {msg && (
        <div
          className={`p-4 rounded-2xl border text-sm flex items-center justify-between ${
            msg.type === 'success'
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
          }`}
        >
          <span>{msg.text}</span>
          <button onClick={() => setMsg(null)} className="text-xs font-semibold underline">
            Tutup
          </button>
        </div>
      )}

      {/* Payroll Records Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">
            Daftar Gaji Periode: {selectedMonth}
          </h3>
          <span className="text-xs text-slate-500">{filteredPayrolls.length} Karyawan Terhitung</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="p-3 rounded-l-xl">Karyawan</th>
                <th className="p-3">Gaji Pokok</th>
                <th className="p-3">Lembur & Bonus</th>
                <th className="p-3">Potongan</th>
                <th className="p-3">Gaji Bersih (Net)</th>
                <th className="p-3">Status</th>
                <th className="p-3 rounded-r-xl text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredPayrolls.map((pay) => {
                const emp = employees.find((e) => e.id === pay.employeeId);
                const gross = pay.basicSalary + pay.fixedAllowance + pay.overtimePay + pay.performanceBonus;
                const deductions = pay.lateDeduction + pay.bpjsHealth + pay.bpjsEmployment + pay.pph21;

                return (
                  <tr key={pay.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">
                      {emp?.name} <span className="text-[10px] text-slate-400">({emp?.nip})</span>
                    </td>
                    <td className="p-3 font-mono">Rp {pay.basicSalary.toLocaleString('id-ID')}</td>
                    <td className="p-3 font-mono text-emerald-600 dark:text-emerald-400">
                      +Rp {(pay.overtimePay + pay.performanceBonus).toLocaleString('id-ID')}
                    </td>
                    <td className="p-3 font-mono text-rose-600 dark:text-rose-400">
                      -Rp {deductions.toLocaleString('id-ID')}
                    </td>
                    <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">
                      Rp {pay.netSalary.toLocaleString('id-ID')}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                          pay.status === 'Dibayarkan'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : pay.status === 'Final (Terkunci)'
                            ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                        }`}
                      >
                        {pay.status}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => setSelectedPayroll(pay)}
                        className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 rounded-xl font-medium transition-colors cursor-pointer"
                      >
                        Slip Gaji
                      </button>
                      {currentRole === 'manager' && pay.status === 'Draft' && (
                        <button
                          onClick={() => updatePayrollStatus(pay.id, 'Final (Terkunci)')}
                          className="px-3 py-1.5 bg-emerald-600 text-white hover:bg-emerald-500 rounded-xl font-medium transition-colors cursor-pointer"
                        >
                          Kunci (Final)
                        </button>
                      )}
                      {currentRole === 'manager' && pay.status === 'Final (Terkunci)' && (
                        <button
                          onClick={() => updatePayrollStatus(pay.id, 'Dibayarkan')}
                          className="px-3 py-1.5 bg-blue-600 text-white hover:bg-blue-500 rounded-xl font-medium transition-colors cursor-pointer"
                        >
                          Tandai Dibayarkan
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Official Payslip Modal / View */}
      {selectedPayroll && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 w-full max-w-2xl shadow-2xl space-y-6 print:m-0 print:shadow-none">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">
                  N
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">SLIP GAJI RESMI NUSAHR</h3>
                  <p className="text-xs text-slate-500">PT NusaHR Indonesia Enterprise • Periode {selectedPayroll.month}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 print:hidden">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-md shadow-indigo-600/30 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak / PDF</span>
                </button>
                <button
                  onClick={() => setSelectedPayroll(null)}
                  className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Slip Details */}
            {(() => {
              const emp = employees.find((e) => e.id === selectedPayroll.employeeId);
              return (
                <div className="space-y-6 text-xs">
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <div>
                      <span className="text-slate-400 block">Nama Karyawan</span>
                      <span className="font-bold text-slate-900 dark:text-white">{emp?.name}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">NIP & Divisi</span>
                      <span className="font-bold text-slate-900 dark:text-white">{emp?.nip} • {emp?.division}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Jabatan</span>
                      <span className="font-bold text-slate-900 dark:text-white">{emp?.position}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Status Penggajian</span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{selectedPayroll.status}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] pb-1 border-b border-slate-200 dark:border-slate-700">
                        Pendapatan (Earnings)
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-600 dark:text-slate-400">Gaji Pokok</span>
                        <span className="font-mono font-medium">Rp {selectedPayroll.basicSalary.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-600 dark:text-slate-400">Tunjangan Tetap</span>
                        <span className="font-mono font-medium">Rp {selectedPayroll.fixedAllowance.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-600 dark:text-slate-400">Upah Lembur</span>
                        <span className="font-mono font-medium">Rp {selectedPayroll.overtimePay.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-600 dark:text-slate-400">Bonus Kinerja KPI</span>
                        <span className="font-mono font-medium">Rp {selectedPayroll.performanceBonus.toLocaleString('id-ID')}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] pb-1 border-b border-slate-200 dark:border-slate-700">
                        Potongan (Deductions)
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-600 dark:text-slate-400">Potongan Keterlambatan</span>
                        <span className="font-mono text-rose-600">Rp {selectedPayroll.lateDeduction.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-600 dark:text-slate-400">BPJS Kesehatan (1%)</span>
                        <span className="font-mono text-rose-600">Rp {selectedPayroll.bpjsHealth.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-600 dark:text-slate-400">BPJS Ketenagakerjaan (2%)</span>
                        <span className="font-mono text-rose-600">Rp {selectedPayroll.bpjsEmployment.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-600 dark:text-slate-400">PPh 21 Sederhana</span>
                        <span className="font-mono text-rose-600">Rp {selectedPayroll.pph21.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-indigo-50 dark:bg-indigo-950/60 rounded-2xl border border-indigo-200 dark:border-indigo-900 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">Total Gaji Bersih (Net Salary)</div>
                      <div className="text-[11px] text-slate-500">Ditransfer langsung ke rekening bank terdaftar</div>
                    </div>
                    <div className="text-xl font-bold font-mono text-indigo-700 dark:text-indigo-300">
                      Rp {selectedPayroll.netSalary.toLocaleString('id-ID')}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
