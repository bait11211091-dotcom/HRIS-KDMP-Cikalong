import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import { Download, Upload, RotateCcw, ShieldCheck, DollarSign, Sliders } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { exportData, importData, resetDemoData, storeSettings, updateStoreSettings } = useHRIS();
  const [importJson, setImportJson] = useState('');
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [tolerance, setTolerance] = useState(storeSettings.cashTolerance);
  const [autoDeduct, setAutoDeduct] = useState(storeSettings.autoDeductMinus);

  const handleSavePolicy = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreSettings({
      cashTolerance: Number(tolerance),
      autoDeductMinus: autoDeduct,
    });
    setMsg({ type: 'success', text: 'Kebijakan toko & selisih kas berhasil diperbarui.' });
  };

  const handleExport = () => {
    const jsonStr = exportData();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nusahr_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg({ type: 'success', text: 'Backup data JSON berhasil diexport.' });
  };

  const handleImport = (e: React.FormEvent) => {
    e.preventDefault();
    const success = importData(importJson);
    if (success) {
      setMsg({ type: 'success', text: 'Data berhasil diimport dari backup JSON.' });
      setImportJson('');
    } else {
      setMsg({ type: 'error', text: 'Gagal mengimport JSON. Format data tidak valid.' });
    }
  };

  const handleReset = () => {
    if (window.confirm('Apakah Anda yakin ingin mereset seluruh data ke kondisi demo awal?')) {
      resetDemoData();
      setMsg({ type: 'success', text: 'Seluruh data berhasil dikembalikan ke demo awal.' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Pengaturan Kebijakan & Backup</h1>
        <p className="text-slate-500 text-xs mt-0.5">Konfigurasi Toleransi Kas, Potongan Gaji Minus, & Manajemen Backup JSON</p>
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

      {/* Store Policy Configuration */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-500" />
          <span>Pengaturan Kebijakan Kas & Potongan Gaji (Store Policy)</span>
        </h3>

        <form onSubmit={handleSavePolicy} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">
                Batas Toleransi Selisih Kas Harian (Rp)
              </label>
              <input
                type="number"
                value={tolerance}
                onChange={(e) => setTolerance(Number(e.target.value))}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Selisih dalam rentang ± ini dianggap KLOP / Balance.</span>
            </div>

            <div className="flex flex-col justify-center">
              <label className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoDeduct}
                  onChange={(e) => setAutoDeduct(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">Opsi Potong Gaji untuk Minus Kas</div>
                  <div className="text-[11px] text-slate-500">Akumulasi minus kas otomatis masuk ke slip gaji bulanan kasir.</div>
                </div>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-5 py-2.5 rounded-xl text-xs shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
          >
            Simpan Kebijakan Toko
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
            <Download className="w-4 h-4 text-indigo-500" />
            <span>Ekspor Full Backup (JSON)</span>
          </h3>
          <p className="text-xs text-slate-500">
            Simpan seluruh data karyawan, absensi, KPI, payroll, dan rekonsiliasi kas ke file JSON lokal.
          </p>
          <button
            onClick={handleExport}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Unduh File Backup JSON</span>
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-amber-500" />
            <span>Reset Data Demo Awal</span>
          </h3>
          <p className="text-xs text-slate-500">
            Kembalikan seluruh data aplikasi ke kondisi simulasi awal.
          </p>
          <button
            onClick={handleReset}
            className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-3 rounded-xl text-xs shadow-lg shadow-amber-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset ke Demo Awal</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
          <Upload className="w-4 h-4 text-emerald-500" />
          <span>Impor Data Backup (JSON)</span>
        </h3>
        <form onSubmit={handleImport} className="space-y-3">
          <textarea
            required
            value={importJson}
            onChange={(e) => setImportJson(e.target.value)}
            placeholder="Tempel kode JSON backup di sini..."
            className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-mono text-slate-900 dark:text-white"
            rows={4}
          ></textarea>
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-6 py-3 rounded-xl text-xs shadow-lg shadow-emerald-600/30 flex items-center gap-2 cursor-pointer transition-all"
          >
            <Upload className="w-4 h-4" />
            <span>Proses Impor Data</span>
          </button>
        </form>
      </div>
    </div>
  );
};
