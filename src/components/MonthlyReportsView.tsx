import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import {
  FileSpreadsheet,
  Printer,
  Calendar,
  Download,
  Building,
  CheckCircle2,
  Shield,
  FileText,
  DollarSign,
  TrendingUp,
} from 'lucide-react';

export const MonthlyReportsView: React.FC = () => {
  const { employees, attendance, kpis, operationalReports, payrolls, storeSettings } = useHRIS();
  const [selectedMonth, setSelectedMonth] = useState('2026-11');

  const handlePrint = () => {
    window.print();
  };

  const downloadCSV = (filename: string, csvContent: string) => {
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportAttendanceCSV = () => {
    let csv = 'NIP,Nama Karyawan,Divisi,Hadir Tepat Waktu,Terlambat (Menit),Alpha/Mangkir\n';
    employees.forEach((emp) => {
      const empAtt = attendance.filter((a) => a.employeeId === emp.id && a.date.startsWith(selectedMonth));
      const hadir = empAtt.filter((a) => a.status === 'Tepat Waktu' || a.status === 'Terlambat').length;
      const totalTelat = empAtt.reduce((sum, a) => sum + (a.lateMinutes || 0), 0);
      const alpha = empAtt.filter((a) => a.status === 'Alpha').length;
      csv += `"${emp.nip}","${emp.name}","${emp.division}",${hadir},${totalTelat},${alpha}\n`;
    });
    downloadCSV(`laporan_absensi_${selectedMonth}.csv`, csv);
  };

  const exportKPICSV = () => {
    let csv = 'NIP,Nama Karyawan,Divisi,Skor Akhir,Grade,Status PIP\n';
    employees.forEach((emp) => {
      const kpi = kpis.find((k) => k.employeeId === emp.id && k.month === selectedMonth);
      csv += `"${emp.nip}","${emp.name}","${emp.division}",${kpi ? kpi.totalScore : 0},"${kpi ? kpi.grade : 'Belum Ada'}","${kpi?.isPIP ? 'PIP Aktif' : 'Normal'}"\n`;
    });
    downloadCSV(`laporan_kpi_${selectedMonth}.csv`, csv);
  };

  const exportOperationalCSV = () => {
    let csv = 'Tanggal,NIP,Kasir/PIC,Status Operasional,Status Kas (Klop/Minus/Plus),Selisih Kas (Rp)\n';
    operationalReports.forEach((op) => {
      const emp = employees.find((e) => e.id === op.employeeId);
      csv += `"${op.date}","${emp?.nip || '-'}","${emp?.name || '-'}","${op.status}","${op.cashReconciliation?.differenceStatus || 'KLOP'}",${op.cashReconciliation?.cashDifference ?? 0}\n`;
    });
    downloadCSV(`laporan_operasional_kas_${selectedMonth}.csv`, csv);
  };

  const exportPayrollCSV = () => {
    let csv = 'NIP,Nama Karyawan,Gaji Pokok,Tunjangan,Gaji Bersih (Net),Status Payroll\n';
    payrolls
      .filter((p) => p.month === selectedMonth)
      .forEach((pay) => {
        const emp = employees.find((e) => e.id === pay.employeeId);
        csv += `"${emp?.nip}","${emp?.name}",${pay.basicSalary},${pay.fixedAllowance},${pay.netSalary},"${pay.status}"\n`;
      });
    downloadCSV(`laporan_payroll_${selectedMonth}.csv`, csv);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Pusat Laporan Bulanan</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Unduh Laporan Resmi CSV/Excel & Cetak PDF Eksekutif Berkop Perusahaan
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white font-mono"
          />
          <button
            onClick={handlePrint}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 cursor-pointer transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / PDF Eksekutif</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Report Card 1 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/60 rounded-2xl text-indigo-600 w-fit">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Laporan Absensi & Lembur</h3>
            <p className="text-xs text-slate-500">Rekap kehadiran, keterlambatan dalam menit, dan total jam lembur seluruh karyawan.</p>
          </div>
          <button
            onClick={exportAttendanceCSV}
            className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Unduh CSV Absensi</span>
          </button>
        </div>

        {/* Report Card 2 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/60 rounded-2xl text-indigo-600 w-fit">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Laporan KPI & Pembinaan PIP</h3>
            <p className="text-xs text-slate-500">Rekap nilai indikator, skor akhir (0-100), grade (A-D), dan status pembinaan PIP.</p>
          </div>
          <button
            onClick={exportKPICSV}
            className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Unduh CSV KPI & PIP</span>
          </button>
        </div>

        {/* Report Card 3 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/60 rounded-2xl text-indigo-600 w-fit">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Laporan Operasional & Kas</h3>
            <p className="text-xs text-slate-500">Rekap harian pembukaan/penutupan toko, status kas (Klop / Minus / Plus), dan kronologi.</p>
          </div>
          <button
            onClick={exportOperationalCSV}
            className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Unduh CSV Operasional Kas</span>
          </button>
        </div>

        {/* Report Card 4 */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/60 rounded-2xl text-indigo-600 w-fit">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Laporan Rekap Payroll Gaji</h3>
            <p className="text-xs text-slate-500">Rincian komponen gaji pokok, tunjangan, potongan selisih kas, dan netto.</p>
          </div>
          <button
            onClick={exportPayrollCSV}
            className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Unduh CSV Payroll</span>
          </button>
        </div>
      </div>
    </div>
  );
};
