import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import {
  Clock,
  Calendar,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Search,
  Plus,
  Shield,
  Edit3,
} from 'lucide-react';

export const AttendanceView: React.FC = () => {
  const {
    attendance,
    employees,
    shifts,
    currentRole,
    clockIn,
    clockOut,
    currentUser,
  } = useHRIS();

  const [searchTerm, setSearchTerm] = useState('');
  const [workMode, setWorkMode] = useState<'WFO' | 'WFH' | 'Dinas Luar'>('WFO');
  const [locationNote, setLocationNote] = useState('');
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];
  const userToday = attendance.find((a) => a.employeeId === currentUser.id && a.date === todayStr);

  const handleClockIn = () => {
    const res = clockIn(workMode, locationNote);
    setMsg({ type: res.success ? 'success' : 'error', text: res.message });
  };

  const handleClockOut = () => {
    const res = clockOut();
    setMsg({ type: res.success ? 'success' : 'error', text: res.message });
  };

  const filteredAttendance = attendance.filter((att) => {
    const emp = employees.find((e) => e.id === att.employeeId);
    if (!emp) return false;
    return (
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.nip.toLowerCase().includes(searchTerm.toLowerCase()) ||
      att.date.includes(searchTerm)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Shift & Absensi Cerdas</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Guardrail Anti-Manipulasi Jam Sistem • Validasi GPS & Sinkronisasi Otomatis
          </p>
        </div>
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

      {/* Quick Clock-In Box for Current User */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-500" />
          <span>Panel Absensi Hari Ini ({todayStr})</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
            <span className="text-xs text-slate-500">Status Anda</span>
            <div className="font-bold text-sm text-slate-900 dark:text-white">
              {userToday?.clockIn ? `Sudah Clock-In (${userToday.status})` : 'Belum Absen Masuk'}
            </div>
            <div className="text-xs text-slate-500 font-mono">
              Masuk: {userToday?.clockIn || '--:--'} | Pulang: {userToday?.clockOut || '--:--'}
            </div>
          </div>

          {!userToday?.clockIn ? (
            <div className="space-y-3 md:col-span-2">
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={workMode}
                  onChange={(e) => setWorkMode(e.target.value as any)}
                  className="p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                >
                  <option value="WFO">WFO (Work From Office - GPS)</option>
                  <option value="WFH">WFH (Work From Home)</option>
                  <option value="Dinas Luar">Dinas Luar Kota</option>
                </select>
                <input
                  type="text"
                  value={locationNote}
                  onChange={(e) => setLocationNote(e.target.value)}
                  placeholder="Catatan lokasi / tugas"
                  className="p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                />
              </div>
              <button
                onClick={handleClockIn}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <MapPin className="w-4 h-4" />
                <span>Clock-In Sekarang (Jam Sistem Terkunci)</span>
              </button>
            </div>
          ) : !userToday?.clockOut ? (
            <div className="md:col-span-2">
              <button
                onClick={handleClockOut}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3.5 rounded-xl text-xs shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Clock className="w-4 h-4" />
                <span>Clock-Out (Selesaikan Jam Kerja Hari Ini)</span>
              </button>
            </div>
          ) : (
            <div className="md:col-span-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-2 p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200 dark:border-emerald-900">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Anda telah menyelesaikan absensi hari ini. Sampai jumpa besok!</span>
            </div>
          )}
        </div>
      </div>

      {/* Attendance Logs Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">Rekapitulasi Absensi Seluruh Karyawan</h3>
          <div className="relative w-full sm:w-72">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari nama karyawan atau tanggal..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="p-3 rounded-l-xl">Karyawan</th>
                <th className="p-3">Tanggal</th>
                <th className="p-3">Mode Kerja</th>
                <th className="p-3">Jam Masuk - Keluar</th>
                <th className="p-3">Status</th>
                <th className="p-3 rounded-r-xl">Catatan / Lokasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredAttendance.slice(0, 15).map((att) => {
                const emp = employees.find((e) => e.id === att.employeeId);
                return (
                  <tr key={att.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">
                      {emp?.name || 'Karyawan'} <span className="text-[10px] text-slate-400">({emp?.nip})</span>
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{att.date}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                        {att.workMode}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-slate-600 dark:text-slate-300">
                      {att.clockIn || '--:--'} - {att.clockOut || '--:--'}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded font-medium ${
                          att.status === 'Tepat Waktu'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : att.status === 'Terlambat'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                            : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                        }`}
                      >
                        {att.status} {att.lateMinutes > 0 ? `(${att.lateMinutes}m)` : ''}
                      </span>
                    </td>
                    <td className="p-3 text-slate-500 truncate max-w-xs">{att.locationNote || '-'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
