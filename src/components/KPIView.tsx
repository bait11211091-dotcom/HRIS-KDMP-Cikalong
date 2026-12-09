import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import { KPIRecord, KPIIndicator, KPIGrade } from '../types/hris';
import {
  Target,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Plus,
  Trash2,
  Lock,
  AlertTriangle,
  User,
  Calendar,
} from 'lucide-react';

export const KPIView: React.FC = () => {
  const { kpis, employees, currentUser, currentRole, saveKPI, finalizeKPI, updatePIPLog } = useHRIS();

  const [selectedEmpId, setSelectedEmpId] = useState<string>(
    currentRole === 'manager' ? employees[1]?.id || 'emp-2' : currentUser.id
  );
  const [selectedMonth, setSelectedMonth] = useState<string>('2026-11');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const currentKpi = kpis.find((k) => k.employeeId === selectedEmpId && k.month === selectedMonth);

  // Editable indicators state for manager/employee
  const [indicators, setIndicators] = useState<KPIIndicator[]>(
    currentKpi?.indicators || [
      { id: 'ind-1', name: 'Penyelesaian Tugas Utama & Kualitas', weight: 50, target: 100, realization: 90 },
      { id: 'ind-2', name: 'Ketepatan Waktu & Disepakati Tim', weight: 50, target: 100, realization: 85 },
    ]
  );

  const [selectedPipWeek, setSelectedPipWeek] = useState<1 | 2 | 3 | 4>(1);
  const [pipNote, setPipNote] = useState('');
  const [pipResult, setPipResult] = useState<'Lanjut' | 'Progress Baik' | 'Lulus ke Grade C' | 'Rekomendasi SP / Putus Kontrak'>('Lanjut');

  const handleAddIndicator = () => {
    setIndicators([
      ...indicators,
      { id: `ind-${Date.now()}`, name: 'Indikator Baru', weight: 10, target: 100, realization: 80 },
    ]);
  };

  const handleRemoveIndicator = (id: string) => {
    setIndicators(indicators.filter((i) => i.id !== id));
  };

  const handleSave = () => {
    setFeedback(null);
    const res = saveKPI({
      id: currentKpi?.id || `kpi-${selectedEmpId}-${selectedMonth}`,
      employeeId: selectedEmpId,
      month: selectedMonth,
      indicators,
      totalScore: 0,
      grade: 'Grade A',
      isFinalized: false,
      isPIP: false,
      pipLogs: currentKpi?.pipLogs || [],
    });

    setFeedback({ type: res.success ? 'success' : 'error', text: res.message });
  };

  const handleCopyTemplate = () => {
    setIndicators([
      { id: 't-1', name: 'Pencapaian Key Deliverables Bulanan', weight: 40, target: 100, realization: 95 },
      { id: 't-2', name: 'Efisiensi & Standar Kualitas Kerja', weight: 30, target: 100, realization: 90 },
      { id: 't-3', name: 'Kolaborasi Tim & Kedisiplinan', weight: 30, target: 100, realization: 85 },
    ]);
    setFeedback({ type: 'success', text: 'Template KPI Divisi berhasil disalin (Total Bobot: 100%).' });
  };

  const handleSavePipLog = () => {
    if (!currentKpi) return;
    updatePIPLog(currentKpi.id, {
      week: selectedPipWeek,
      targetWeek: 'Peningkatan capaian indikator utama ke standar minimum 60.',
      oneOnOneNotes: pipNote,
      result: pipResult,
      updatedAt: new Date().toISOString().split('T')[0],
    });
    setFeedback({ type: 'success', text: `Log Mentoring Minggu ke-${selectedPipWeek} berhasil disimpan.` });
    setPipNote('');
  };

  const targetEmp = employees.find((e) => e.id === selectedEmpId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Manajemen KPI & Rapor PIP</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Validasi Ketat Bobot 100% • Protokol Otomatis Grade D & Pembinaan 30 Hari
          </p>
        </div>
        {currentRole === 'manager' && (
          <button
            onClick={handleCopyTemplate}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 cursor-pointer transition-all self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4" />
            <span>Salin Template KPI Divisi</span>
          </button>
        )}
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-2xl border text-sm flex items-center justify-between ${
            feedback.type === 'success'
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
          }`}
        >
          <span>{feedback.text}</span>
          <button onClick={() => setFeedback(null)} className="text-xs font-semibold underline">
            Tutup
          </button>
        </div>
      )}

      {/* Select Employee & Period */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        {currentRole === 'manager' && (
          <div className="w-full md:w-1/2">
            <label className="block text-xs font-medium text-slate-500 mb-1">Pilih Karyawan</label>
            <select
              value={selectedEmpId}
              onChange={(e) => {
                setSelectedEmpId(e.target.value);
                const found = kpis.find((k) => k.employeeId === e.target.value && k.month === selectedMonth);
                if (found) setIndicators(found.indicators);
              }}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
            >
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.division})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="w-full md:w-1/2">
          <label className="block text-xs font-medium text-slate-500 mb-1">Periode Bulan KPI</label>
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* KPI Indicators Table & Scoring */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              Indikator Kinerja Utama ({targetEmp?.name})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Total Bobot wajib tepat 100% sebelum disimpan & difinalisasi.</p>
          </div>
          {currentKpi?.isFinalized && (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 text-xs font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>Terkunci & Terfinalisasi</span>
            </span>
          )}
        </div>

        <div className="space-y-3">
          {indicators.map((ind, idx) => (
            <div key={ind.id || idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 items-center">
              <div className="md:col-span-5">
                <label className="block text-[10px] uppercase font-semibold text-slate-400 mb-1">Nama Indikator</label>
                <input
                  type="text"
                  disabled={currentKpi?.isFinalized}
                  value={ind.name}
                  onChange={(e) => {
                    const copy = [...indicators];
                    copy[idx].name = e.target.value;
                    setIndicators(copy);
                  }}
                  className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] uppercase font-semibold text-slate-400 mb-1">Bobot (%)</label>
                <input
                  type="number"
                  disabled={currentKpi?.isFinalized}
                  value={ind.weight}
                  onChange={(e) => {
                    const copy = [...indicators];
                    copy[idx].weight = Number(e.target.value);
                    setIndicators(copy);
                  }}
                  className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] uppercase font-semibold text-slate-400 mb-1">Target</label>
                <input
                  type="number"
                  disabled={currentKpi?.isFinalized}
                  value={ind.target}
                  onChange={(e) => {
                    const copy = [...indicators];
                    copy[idx].target = Number(e.target.value);
                    setIndicators(copy);
                  }}
                  className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] uppercase font-semibold text-slate-400 mb-1">Realisasi</label>
                <input
                  type="number"
                  disabled={currentKpi?.isFinalized}
                  value={ind.realization}
                  onChange={(e) => {
                    const copy = [...indicators];
                    copy[idx].realization = Number(e.target.value);
                    setIndicators(copy);
                  }}
                  className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div className="md:col-span-1 flex items-end justify-center pt-5">
                {!currentKpi?.isFinalized && (
                  <button
                    onClick={() => handleRemoveIndicator(ind.id)}
                    className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}

          {!currentKpi?.isFinalized && (
            <button
              onClick={handleAddIndicator}
              className="w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-2xl text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Indikator KPI</span>
            </button>
          )}
        </div>

        {/* Summary Footer & Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="text-xs text-slate-600 dark:text-slate-300">
            Total Bobot Saat Ini:{' '}
            <span
              className={`font-bold font-mono ${
                indicators.reduce((sum, i) => sum + i.weight, 0) === 100
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {indicators.reduce((sum, i) => sum + i.weight, 0)}%
            </span>{' '}
            (Wajib 100%)
          </div>

          {!currentKpi?.isFinalized && (
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-5 py-2.5 rounded-xl text-xs shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
              >
                Simpan & Hitung Skor
              </button>
              {currentRole === 'manager' && currentKpi && (
                <button
                  onClick={() => finalizeKPI(currentKpi.id)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-5 py-2.5 rounded-xl text-xs shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
                >
                  Finalisasi Nilai (Kunci Payroll)
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* PIP (Performance Improvement Plan) Protocol for Grade D */}
      {currentKpi?.isPIP && (
        <div className="bg-gradient-to-br from-amber-950/20 via-slate-900 to-rose-950/20 border border-amber-500/30 rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/20 rounded-2xl text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Protokol Pembinaan Karyawan (PIP 30 Hari)</h3>
              <p className="text-xs text-slate-400">
                Skor final &lt; 60 (Grade D). Bonus kinerja dibekukan dan log evaluasi mingguan wajib diisi.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((w) => {
              const log = currentKpi.pipLogs.find((l) => l.week === w);
              return (
                <div
                  key={w}
                  onClick={() => setSelectedPipWeek(w as any)}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    selectedPipWeek === w
                      ? 'bg-amber-500/20 border-amber-500 text-white'
                      : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="font-bold text-xs">Minggu ke-{w}</div>
                  <div className="text-[11px] text-slate-400 mt-1 truncate">
                    {log ? log.result : 'Belum dievaluasi'}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-5 space-y-4">
            <h4 className="font-bold text-sm text-white">Input Evaluasi 1-on-1 Minggu ke-{selectedPipWeek}</h4>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Catatan Mentoring & Hasil Evaluasi</label>
              <textarea
                value={pipNote}
                onChange={(e) => setPipNote(e.target.value)}
                placeholder="Catat perkembangan target perbaikan mingguan..."
                className="w-full p-3 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white"
                rows={3}
              ></textarea>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Status Hasil Minggu Ini</label>
                <select
                  value={pipResult}
                  onChange={(e) => setPipResult(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white"
                >
                  <option value="Lanjut">Lanjut Pembinaan</option>
                  <option value="Progress Baik">Progress Baik</option>
                  <option value="Lulus ke Grade C">Lulus ke Grade C (Selesai PIP)</option>
                  <option value="Rekomendasi SP / Putus Kontrak">Rekomendasi SP / Putus Kontrak</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={handleSavePipLog}
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-2.5 rounded-xl text-xs shadow-lg shadow-amber-600/30 transition-all cursor-pointer"
                >
                  Simpan Log PIP Minggu ke-{selectedPipWeek}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
