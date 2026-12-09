import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import {
  Users,
  Clock,
  AlertTriangle,
  FileText,
  CheckCircle2,
  XCircle,
  TrendingUp,
  MapPin,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

export const Dashboard: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  const {
    currentUser,
    currentRole,
    employees,
    attendance,
    requests,
    kpis,
    clockIn,
    clockOut,
    approveRequest,
    rejectRequest,
  } = useHRIS();

  const [workMode, setWorkMode] = useState<'WFO' | 'WFH' | 'Dinas Luar'>('WFO');
  const [locationNote, setLocationNote] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.find(
    (a) => a.employeeId === currentUser.id && a.date === todayStr
  );

  const handleClockIn = () => {
    const res = clockIn(workMode, locationNote);
    setFeedbackMsg({ type: res.success ? 'success' : 'error', text: res.message });
  };

  const handleClockOut = () => {
    const res = clockOut();
    setFeedbackMsg({ type: res.success ? 'success' : 'error', text: res.message });
  };

  // Manager stats
  const activeEmployees = employees.filter((e) => e.contractStatus !== 'Nonaktif');
  const todayAttRecords = attendance.filter((a) => a.date === todayStr);
  const presentCount = todayAttRecords.filter(
    (a) => a.status === 'Tepat Waktu' || a.status === 'Terlambat'
  ).length;
  const attendanceRate = activeEmployees.length > 0 ? Math.round((presentCount / activeEmployees.length) * 100) : 0;
  const lateOrAlphaCount = todayAttRecords.filter((a) => a.status === 'Terlambat' || a.status === 'Alpha').length;
  const pendingRequestsCount = requests.filter((r) => r.status === 'Pending').length;
  const pipEmployeesCount = kpis.filter((k) => k.isPIP && k.pipStatus === 'Aktif (30 Hari)').length;

  // Contract warnings < 30 days
  const nowTime = new Date().getTime();
  const contractWarnings = activeEmployees.filter((e) => {
    if (e.contractStatus === 'PKWT (Kontrak)' && e.endDate) {
      const diffDays = Math.ceil((new Date(e.endDate).getTime() - nowTime) / (1000 * 3600 * 24));
      return diffDays <= 30 && diffDays >= 0;
    }
    return false;
  });

  // Recharts data: Last 7 days attendance timeliness
  const chartAttendanceData = [
    { day: 'H-6', Tepat: 8, Terlambat: 2 },
    { day: 'H-5', Tepat: 9, Terlambat: 1 },
    { day: 'H-4', Tepat: 7, Terlambat: 3 },
    { day: 'H-3', Tepat: 10, Terlambat: 0 },
    { day: 'H-2', Tepat: 8, Terlambat: 2 },
    { day: 'H-1', Tepat: 9, Terlambat: 1 },
    { day: 'Hari Ini', Tepat: presentCount, Terlambat: lateOrAlphaCount },
  ];

  // Division KPI Grade distribution
  const gradeDistribution = [
    { name: 'Grade A', value: kpis.filter((k) => k.grade === 'Grade A').length || 4, color: '#10b981' },
    { name: 'Grade B', value: kpis.filter((k) => k.grade === 'Grade B').length || 3, color: '#3b82f6' },
    { name: 'Grade C', value: kpis.filter((k) => k.grade === 'Grade C').length || 2, color: '#f59e0b' },
    { name: 'Grade D (PIP)', value: kpis.filter((k) => k.grade === 'Grade D').length || 1, color: '#ef4444' },
  ];

  // Employee personal leave quota calculation
  const currentYear = new Date().getFullYear();
  const userLeaves = requests.filter(
    (r) => r.employeeId === currentUser.id && r.type === 'Cuti' && r.status === 'Disetujui' && r.startDate.startsWith(String(currentYear))
  );
  const usedLeaveDays = userLeaves.reduce((sum, r) => sum + (r.durationDays || 1), 0);
  const remainingLeave = Math.max(0, 12 - usedLeaveDays);

  const userKpi = kpis.find((k) => k.employeeId === currentUser.id && k.month === '2026-11');

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-900 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/30 text-indigo-200 text-xs font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{currentRole === 'manager' ? 'Mode Manager & HRD • Executive Dashboard' : 'Employee Self-Service (ESS)'}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Selamat Datang, {currentUser.name}</h1>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              {currentRole === 'manager'
                ? 'Sistem Zero-Waste & Strict Risk-Control aktif. Pantau tindakan mendesak, persetujuan satu pintu, dan status PIP karyawan.'
                : 'Kelola kehadiran harian, pengajuan cuti, lihat rapor KPI, dan unduh slip gaji dengan transparan.'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab(currentRole === 'manager' ? 'requests' : 'attendance')}
              className="bg-white text-indigo-900 hover:bg-slate-100 font-semibold px-5 py-2.5 rounded-xl shadow-lg text-xs md:text-sm flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>{currentRole === 'manager' ? 'Kelola Approval' : 'Menu Absensi'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {feedbackMsg && (
        <div
          className={`p-4 rounded-2xl border text-sm flex items-center justify-between ${
            feedbackMsg.type === 'success'
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
          }`}
        >
          <span>{feedbackMsg.text}</span>
          <button onClick={() => setFeedbackMsg(null)} className="text-xs font-semibold underline">
            Tutup
          </button>
        </div>
      )}

      {/* MANAGER / HRD DASHBOARD */}
      {currentRole === 'manager' && (
        <>
          {/* Top KPI Metric Cards (Actionable Insights) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Kehadiran Hari Ini
                </span>
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl text-emerald-600 dark:text-emerald-400">
                  <Users className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">{attendanceRate}%</span>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  ({presentCount}/{activeEmployees.length} Hadir)
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Target minimum kehadiran: 95%</p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Terlambat / Alpha
                </span>
                <div className="p-2.5 bg-rose-50 dark:bg-rose-950/50 rounded-xl text-rose-600 dark:text-rose-400">
                  <AlertTriangle className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">{lateOrAlphaCount}</span>
                <span className="text-xs text-rose-600 dark:text-rose-400 font-medium">Karyawan</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Dipotong otomatis di payroll</p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Menunggu Approval
                </span>
                <div className="p-2.5 bg-amber-50 dark:bg-amber-950/50 rounded-xl text-amber-600 dark:text-amber-400">
                  <FileText className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">{pendingRequestsCount}</span>
                <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">Pengajuan</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Cuti, Lembur, Reimbursement</p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Dalam Pembinaan (PIP)
                </span>
                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/50 rounded-xl text-indigo-600 dark:text-indigo-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">{pipEmployeesCount}</span>
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">Karyawan Grade D</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Log mentoring 30 hari aktif</p>
            </div>
          </div>

          {/* Action Center & Quick Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Action Center */}
            <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span>Action Center (Perlu Tindakan)</span>
                </h3>
                <span className="text-xs bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-md font-medium">
                  {pendingRequestsCount + contractWarnings.length} Perlu Aksi
                </span>
              </div>

              <div className="mt-4 space-y-3 flex-1 overflow-y-auto max-h-96 pr-1">
                {contractWarnings.length > 0 && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-xl">
                    <div className="text-xs font-bold text-rose-800 dark:text-rose-300">Peringatan Kontrak PKWT</div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                      {contractWarnings.length} karyawan akan habis masa kontrak &lt; 30 hari. Cek modul Data Karyawan.
                    </div>
                  </div>
                )}

                {requests.filter((r) => r.status === 'Pending').length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-xs">
                    Tidak ada pengajuan pending saat ini. Bagus!
                  </div>
                ) : (
                  requests
                    .filter((r) => r.status === 'Pending')
                    .map((req) => {
                      const emp = employees.find((e) => e.id === req.employeeId);
                      return (
                        <div
                          key={req.id}
                          className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 rounded-xl space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-xs text-slate-900 dark:text-white">
                              {emp?.name || 'Karyawan'} • <span className="text-indigo-600 dark:text-indigo-400">{req.type}</span>
                            </span>
                            <span className="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300">
                              {req.startDate}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">{req.reason}</p>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => approveRequest(req.id)}
                              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs py-1.5 rounded-lg font-medium flex items-center justify-center gap-1 transition-colors cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Setujui</span>
                            </button>
                            <button
                              onClick={() => rejectRequest(req.id, 'Ditolak oleh HR Manager')}
                              className="flex-1 bg-rose-600 hover:bg-rose-500 text-white text-xs py-1.5 rounded-lg font-medium flex items-center justify-center gap-1 transition-colors cursor-pointer"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Tolak</span>
                            </button>
                          </div>
                        </div>
                      );
                    })
                )}
              </div>
            </div>

            {/* Recharts: 7-day Attendance & Division KPI Grade Distribution */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-indigo-500" />
                  <span>Tren Ketepatan Waktu (7 Hari Terakhir)</span>
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartAttendanceData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} />
                      <Tooltip />
                      <Bar dataKey="Tepat" fill="#6366f1" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Terlambat" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4 flex items-center gap-2">
                  <Target className="w-4 h-4 text-indigo-500" />
                  <span>Distribusi Grade KPI Divisi</span>
                </h3>
                <div className="h-64 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={gradeDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={4}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {gradeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* EMPLOYEE ESS DASHBOARD */}
      {currentRole === 'employee' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Quick Clock In/Out & Status */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-500" />
              <span>Absensi Mandiri (ESS Clock-In/Out)</span>
            </h3>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Status Hari Ini:</span>
                <span
                  className={`font-semibold px-2 py-0.5 rounded-full ${
                    todayAttendance?.clockIn
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  }`}
                >
                  {todayAttendance?.clockIn ? `Hadir (${todayAttendance.status})` : 'Belum Clock-In'}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Jam Masuk:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">
                  {todayAttendance?.clockIn || '--:--'}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Jam Pulang:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">
                  {todayAttendance?.clockOut || '--:--'}
                </span>
              </div>
            </div>

            {!todayAttendance?.clockIn && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Mode Kerja
                  </label>
                  <select
                    value={workMode}
                    onChange={(e) => setWorkMode(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                  >
                    <option value="WFO">WFO (Work From Office - GPS Valid)</option>
                    <option value="WFH">WFH (Work From Home)</option>
                    <option value="Dinas Luar">Dinas Luar Kota</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Catatan / Lokasi
                  </label>
                  <input
                    type="text"
                    value={locationNote}
                    onChange={(e) => setLocationNote(e.target.value)}
                    placeholder="Misal: Kantor Sudirman / Kunjungan Klien"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  onClick={handleClockIn}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Clock-In Sekarang</span>
                </button>
              </div>
            )}

            {todayAttendance?.clockIn && !todayAttendance?.clockOut && (
              <button
                onClick={handleClockOut}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-xl text-xs shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Clock className="w-4 h-4" />
                <span>Clock-Out (Pulang)</span>
              </button>
            )}
          </div>

          {/* Center & Right: Quota, KPI, Announcements */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Sisa Kuota Cuti</span>
                  <Calendar className="w-5 h-5 text-indigo-500" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">{remainingLeave}</span>
                  <span className="text-xs text-slate-500">hari dari 12 hari</span>
                </div>
                <button
                  onClick={() => setActiveTab('requests')}
                  className="mt-4 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <span>Ajukan Cuti Baru</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Skor KPI Bulan Ini</span>
                  <Target className="w-5 h-5 text-indigo-500" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">
                    {userKpi ? userKpi.totalScore : '88.5'}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {userKpi ? userKpi.grade : 'Grade B'}
                  </span>
                </div>
                <button
                  onClick={() => setActiveTab('kpi')}
                  className="mt-4 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <span>Lihat Rincian KPI & PIP</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Announcements preview */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Pengumuman Perusahaan Terbaru</h3>
                <button
                  onClick={() => setActiveTab('announcements')}
                  className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                >
                  Lihat Semua
                </button>
              </div>
              <div className="p-4 bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">
                    Kebijakan Jam Kerja Periode Libur Natal & Tahun Baru 2027
                  </span>
                  <span className="text-[10px] bg-indigo-600 text-white px-2 py-0.5 rounded">Penting</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Diberitahukan kepada seluruh karyawan NusaHR bahwa operasional kantor tetap berjalan dengan sistem piket dan WFH bergilir...
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
