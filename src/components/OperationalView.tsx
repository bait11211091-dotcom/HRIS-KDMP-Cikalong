import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import { OperationalReport, CashDenomination } from '../types/hris';
import {
  ClipboardCheck,
  Camera,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Calendar,
  Clock,
  User,
  Plus,
  X,
  FileText,
  Building,
  DollarSign,
  TrendingDown,
  TrendingUp,
  Filter,
} from 'lucide-react';

export const OperationalView: React.FC = () => {
  const {
    operationalReports,
    employees,
    currentUser,
    currentRole,
    storeSettings,
    submitOperationalReport,
    verifyOperationalReport,
  } = useHRIS();

  const [activeTab, setActiveTab] = useState<'form' | 'monitoring' | 'recap'>('form');
  const [reportDate, setReportDate] = useState(new Date().toISOString().split('T')[0]);

  // Phase 1 Form
  const [devicesNormal, setDevicesNormal] = useState(true);
  const [areaTidy, setAreaTidy] = useState(true);
  const [uniformReady, setUniformReady] = useState(true);
  const [cashBalanceCorrect, setCashBalanceCorrect] = useState(true);
  const [openingPhoto, setOpeningPhoto] = useState(
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80'
  );

  // Phase 2 Form
  const [floorGlassClean, setFloorGlassClean] = useState(true);
  const [deskWarehouseTidy, setDeskWarehouseTidy] = useState(true);
  const [restroomGarbageClean, setRestroomGarbageClean] = useState(true);
  const [facilityDamageNote, setFacilityDamageNote] = useState('');

  // Phase 3 & Cash Reconciliation Form
  const [acOff, setAcOff] = useState(true);
  const [lightsOff, setLightsOff] = useState(true);
  const [waterClosed, setWaterClosed] = useState(true);
  const [cctvSafeLocked, setCctvSafeLocked] = useState(true);
  const [closingPhoto, setClosingPhoto] = useState(
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=80'
  );

  const [initialCashBalance, setInitialCashBalance] = useState(1500000);
  const [systemCashSales, setSystemCashSales] = useState(2500000);
  const [systemNonCashSales, setSystemNonCashSales] = useState(4000000);
  const [pettyCashOut, setPettyCashOut] = useState(0);
  const [pettyCashNote, setPettyCashNote] = useState('');

  // Denominations
  const [denoms, setDenoms] = useState<CashDenomination>({
    val100k: 25,
    val50k: 10,
    val20k: 10,
    val10k: 5,
    val5k: 4,
    val2k: 0,
    val1k: 0,
    val500: 0,
  });

  const [cashierChronology, setCashierChronology] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [violationModalId, setViolationModalId] = useState<string | null>(null);
  const [violationText, setViolationText] = useState('');
  const [recapFilter, setRecapFilter] = useState<'All' | 'MINUS' | 'PLUS'>('All');

  // Calculations
  const calculatedPhysicalCash =
    denoms.val100k * 100000 +
    denoms.val50k * 50000 +
    denoms.val20k * 20000 +
    denoms.val10k * 10000 +
    denoms.val5k * 5000 +
    denoms.val2k * 2000 +
    denoms.val1k * 1000 +
    denoms.val500 * 500;

  const expectedPhysicalCash = initialCashBalance + systemCashSales - pettyCashOut;
  const cashDifference = calculatedPhysicalCash - expectedPhysicalCash;

  let differenceStatus: 'KLOP' | 'MINUS' | 'PLUS' = 'KLOP';
  if (Math.abs(cashDifference) <= storeSettings.cashTolerance) {
    differenceStatus = 'KLOP';
  } else if (cashDifference < 0) {
    differenceStatus = 'MINUS';
  } else {
    differenceStatus = 'PLUS';
  }

  const needsChronology = differenceStatus !== 'KLOP';

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (needsChronology && !cashierChronology.trim()) {
      setFeedback({
        type: 'error',
        text: 'Guardrail Anti-Manipulasi: Selisih kas terdeteksi (MINUS/PLUS). Anda wajib mengisi Kronologi / Dugaan Penyebab Selisih Kas.',
      });
      return;
    }

    const nowTimeStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

    const res = submitOperationalReport({
      employeeId: currentUser.id,
      date: reportDate,
      phase1Opening: {
        photoUrl: openingPhoto,
        timestamp: nowTimeStr,
        devicesNormal,
        areaTidy,
        uniformReady,
        cashBalanceCorrect,
      },
      phase2Cleanliness: {
        floorGlassClean,
        deskWarehouseTidy,
        restroomGarbageClean,
        facilityDamageNote,
      },
      phase3Closing: {
        photoUrl: closingPhoto,
        timestamp: nowTimeStr,
        acOff,
        lightsOff,
        waterClosed,
        cctvSafeLocked,
      },
      cashReconciliation: {
        initialCashBalance,
        systemCashSales,
        systemNonCashSales,
        pettyCashOut,
        pettyCashNote,
        denominations: denoms,
        actualPhysicalCash: calculatedPhysicalCash,
        expectedPhysicalCash,
        cashDifference,
        differenceStatus,
        cashierChronology,
      },
    });

    setFeedback({ type: res.success ? 'success' : 'error', text: res.message });
  };

  // Manager stats for Monitoring & Rekap Omset
  const monthReports = operationalReports;
  const totalMinusMonth = monthReports
    .filter((r) => r.cashReconciliation?.differenceStatus === 'MINUS')
    .reduce((sum, r) => sum + Math.abs(r.cashReconciliation?.cashDifference ?? 0), 0);

  const totalPlusMonth = monthReports
    .filter((r) => r.cashReconciliation?.differenceStatus === 'PLUS')
    .reduce((sum, r) => sum + (r.cashReconciliation?.cashDifference ?? 0), 0);

  const filteredRecaps = monthReports.filter((r) => {
    if (recapFilter === 'MINUS') return r.cashReconciliation?.differenceStatus === 'MINUS';
    if (recapFilter === 'PLUS') return r.cashReconciliation?.differenceStatus === 'PLUS';
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Operasional Harian & Rekonsiliasi Kas
          </h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Sistem Deteksi Selisih Kas (Minus/Plus) Otomatis • Terintegrasi ke KPI & Payroll
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('form')}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'form'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            Form Closing & Rekonsiliasi Kas
          </button>
          <button
            onClick={() => setActiveTab('monitoring')}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'monitoring'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            Monitoring & Verifikasi Manager
          </button>
          <button
            onClick={() => setActiveTab('recap')}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'recap'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            Monitoring & Rekap Omset
          </button>
        </div>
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

      {/* TAB 1: FORM CLOSING & KAS RECONCILIATION */}
      {activeTab === 'form' && (
        <form onSubmit={handleSubmitReport} className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex items-center justify-between">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Tanggal Pelaporan Closing</label>
              <input
                type="date"
                value={reportDate}
                onChange={(e) => setReportDate(e.target.value)}
                className="p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">Batas Toleransi Selisih Kas</div>
              <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                ± Rp {storeSettings.cashTolerance.toLocaleString('id-ID')}
              </div>
            </div>
          </div>

          {/* FASE 1: OPENING */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Fase 1: Opening & Persiapan</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <label className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <input
                  type="checkbox"
                  checked={devicesNormal}
                  onChange={(e) => setDevicesNormal(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
                <span>Perangkat POS & Wi-Fi normal</span>
              </label>
              <label className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <input
                  type="checkbox"
                  checked={cashBalanceCorrect}
                  onChange={(e) => setCashBalanceCorrect(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
                <span>Saldo kas awal siap</span>
              </label>
            </div>
          </div>

          {/* FASE 2: 5R & KENDALA */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Fase 2: Kebersihan 5R & Fasilitas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <label className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <input
                  type="checkbox"
                  checked={floorGlassClean}
                  onChange={(e) => setFloorGlassClean(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
                <span>Lantai & kaca bersih</span>
              </label>
              <input
                type="text"
                value={facilityDamageNote}
                onChange={(e) => setFacilityDamageNote(e.target.value)}
                placeholder="Catatan kendala fasilitas (opsional)"
                className="p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* FASE 3: CLOSING & REKONSILIASI KAS */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/60 rounded-xl text-indigo-600 dark:text-indigo-400">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  Fase 3: Closing & Kalkulator Rekonsiliasi Kas
                </h3>
                <p className="text-xs text-slate-500">Bandingkan omset sistem dengan fisik aktual secara real-time.</p>
              </div>
            </div>

            {/* Input Omset Sistem & Petty Cash */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Saldo Kas Awal (Rp)</label>
                <input
                  type="number"
                  value={initialCashBalance}
                  onChange={(e) => setInitialCashBalance(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono font-bold"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Omset Tunai Sistem (Rp)</label>
                <input
                  type="number"
                  value={systemCashSales}
                  onChange={(e) => setSystemCashSales(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono font-bold"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Omset Non-Tunai/QRIS (Rp)</label>
                <input
                  type="number"
                  value={systemNonCashSales}
                  onChange={(e) => setSystemNonCashSales(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Pengeluaran Kas Kecil (Petty Cash) (Rp)</label>
                <input
                  type="number"
                  value={pettyCashOut}
                  onChange={(e) => setPettyCashOut(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Keterangan Petty Cash</label>
                <input
                  type="text"
                  value={pettyCashNote}
                  onChange={(e) => setPettyCashNote(e.target.value)}
                  placeholder="Misal: Beli konsumsi kurir / ATK"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                />
              </div>
            </div>

            {/* Cash Denomination Counter Table */}
            <div>
              <h4 className="font-semibold text-xs text-slate-800 dark:text-slate-200 mb-2">
                Kalkulator Pecahan Uang Fisik Aktual (Cash Denomination Counter)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  { label: 'Rp 100.000', key: 'val100k' },
                  { label: 'Rp 50.000', key: 'val50k' },
                  { label: 'Rp 20.000', key: 'val20k' },
                  { label: 'Rp 10.000', key: 'val10k' },
                  { label: 'Rp 5.000', key: 'val5k' },
                  { label: 'Rp 2.000', key: 'val2k' },
                  { label: 'Rp 1.000', key: 'val1k' },
                  { label: 'Rp 500', key: 'val500' },
                ].map((d) => (
                  <div key={d.key} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
                    <div className="text-slate-500 font-medium mb-1">{d.label}</div>
                    <input
                      type="number"
                      min={0}
                      value={(denoms as any)[d.key]}
                      onChange={(e) =>
                        setDenoms({ ...denoms, [d.key]: Math.max(0, Number(e.target.value)) })
                      }
                      className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg font-mono font-bold text-center"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Reconciliation Status Result Box */}
            <div className="p-6 bg-slate-900 rounded-2xl text-white space-y-4 shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono border-b border-slate-800 pb-4">
                <div>
                  <span className="text-slate-400 block font-sans">Uang Fisik Seharusnya:</span>
                  <span className="text-base font-bold text-indigo-300">
                    Rp {expectedPhysicalCash.toLocaleString('id-ID')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-sans">Total Uang Fisik Aktual:</span>
                  <span className="text-base font-bold text-emerald-300">
                    Rp {calculatedPhysicalCash.toLocaleString('id-ID')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-sans">Selisih Kas:</span>
                  <span
                    className={`text-base font-bold ${
                      differenceStatus === 'KLOP'
                        ? 'text-emerald-400'
                        : differenceStatus === 'MINUS'
                        ? 'text-rose-400'
                        : 'text-amber-400'
                    }`}
                  >
                    {cashDifference >= 0 ? `+Rp ${cashDifference.toLocaleString('id-ID')}` : `-Rp ${Math.abs(cashDifference).toLocaleString('id-ID')}`}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400">Status Rekonsiliasi Kas</div>
                  <div className="text-xs text-slate-300 mt-0.5">Batas toleransi sistem: ± Rp {storeSettings.cashTolerance.toLocaleString('id-ID')}</div>
                </div>
                <div
                  className={`px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wider shadow-lg ${
                    differenceStatus === 'KLOP'
                      ? 'bg-emerald-600 text-white'
                      : differenceStatus === 'MINUS'
                      ? 'bg-rose-600 text-white animate-pulse'
                      : 'bg-amber-600 text-white'
                  }`}
                >
                  {differenceStatus === 'KLOP' && 'KLOP / BALANCE (Rp 0)'}
                  {differenceStatus === 'MINUS' && `MINUS KAS (-Rp ${Math.abs(cashDifference).toLocaleString('id-ID')})`}
                  {differenceStatus === 'PLUS' && `PLUS KAS (+Rp ${cashDifference.toLocaleString('id-ID')})`}
                </div>
              </div>

              {needsChronology && (
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <label className="block text-xs font-bold text-amber-300">
                    Guardrail Anti-Manipulasi: Wajib Isi Kronologi / Dugaan Penyebab Selisih Kas
                  </label>
                  <textarea
                    required
                    value={cashierChronology}
                    onChange={(e) => setCashierChronology(e.target.value)}
                    placeholder="Jelaskan secara transparan mengapa terjadi selisih kas (kurang kembalian, salah input, dll)..."
                    className="w-full p-3 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white"
                    rows={3}
                  ></textarea>
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-2xl shadow-xl shadow-indigo-600/30 text-sm transition-all cursor-pointer"
          >
            Kirim Laporan Closing & Rekonsiliasi Kas
          </button>
        </form>
      )}

      {/* TAB 2: MONITORING MANAGER */}
      {activeTab === 'monitoring' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
              Verifikasi Laporan Closing & Selisih Kas ({operationalReports.length} Laporan)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {operationalReports.map((op) => {
              const emp = employees.find((e) => e.id === op.employeeId);
              const diffStatus = op.cashReconciliation?.differenceStatus || 'KLOP';

              return (
                <div
                  key={op.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                        {emp?.name || 'Karyawan'} • <span className="text-indigo-600">{emp?.division}</span>
                      </h4>
                      <div className="text-xs text-slate-500">Tanggal: {op.date}</div>
                    </div>
                    <div className="flex gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          diffStatus === 'KLOP'
                            ? 'bg-emerald-100 text-emerald-700'
                            : diffStatus === 'MINUS'
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {diffStatus} ({(op.cashReconciliation?.cashDifference ?? 0) >= 0 ? `+${op.cashReconciliation?.cashDifference ?? 0}` : op.cashReconciliation?.cashDifference ?? 0})
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          op.status === 'Valid'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {op.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs space-y-1 font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Omset Tunai Sistem:</span>
                      <span>Rp {(op.cashReconciliation?.systemCashSales ?? 0).toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Uang Fisik Aktual:</span>
                      <span>Rp {(op.cashReconciliation?.actualPhysicalCash ?? 0).toLocaleString('id-ID')}</span>
                    </div>
                    {op.cashReconciliation?.cashierChronology && (
                      <div className="pt-2 text-slate-600 dark:text-slate-300 font-sans italic">
                        <strong>Kronologi Kasir:</strong> "{op.cashReconciliation?.cashierChronology}"
                      </div>
                    )}
                  </div>

                  {currentRole === 'manager' && (
                    <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={() => verifyOperationalReport(op.id, 'Valid')}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs py-2 rounded-xl font-medium flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Verifikasi Valid</span>
                      </button>
                      <button
                        onClick={() => setViolationModalId(op.id)}
                        className="flex-1 bg-rose-600 hover:bg-rose-500 text-white text-xs py-2 rounded-xl font-medium flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <AlertTriangle className="w-4 h-4" />
                        <span>Temuan Kelalaian</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: MONITORING & REKAP OMSET */}
      {activeTab === 'recap' && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Total Akumulasi Minus Kas Bulan Ini
                </span>
                <div className="p-2.5 bg-rose-50 dark:bg-rose-950/50 rounded-xl text-rose-600">
                  <TrendingDown className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3 text-2xl font-bold font-mono text-rose-600">
                -Rp {totalMinusMonth.toLocaleString('id-ID')}
              </div>
              <p className="text-xs text-slate-400 mt-1">Otomatis masuk potongan gaji jika diaktifkan</p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Total Akumulasi Plus Kas Bulan Ini
                </span>
                <div className="p-2.5 bg-amber-50 dark:bg-amber-950/50 rounded-xl text-amber-600">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3 text-2xl font-bold font-mono text-amber-600">
                +Rp {totalPlusMonth.toLocaleString('id-ID')}
              </div>
              <p className="text-xs text-slate-400 mt-1">Masuk sebagai kas surplus perusahaan</p>
            </div>
          </div>

          {/* Table & Quick Filters */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">Rekapitulasi Omset & Rekonsiliasi Kas Harian</h3>
              <div className="flex gap-1.5 text-xs">
                {['All', 'MINUS', 'PLUS'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setRecapFilter(f as any)}
                    className={`px-3 py-1.5 rounded-xl font-medium transition-colors ${
                      recapFilter === f
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {f === 'All' ? 'Semua Transaksi' : f === 'MINUS' ? 'Hanya Minus' : 'Hanya Plus'}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="p-3 rounded-l-xl">Tanggal</th>
                    <th className="p-3">Kasir</th>
                    <th className="p-3">Omset (Tunai+QRIS)</th>
                    <th className="p-3">Uang Fisik Aktual</th>
                    <th className="p-3">Selisih Kas</th>
                    <th className="p-3">Kronologi Kasir</th>
                    <th className="p-3 rounded-r-xl">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                  {filteredRecaps.map((op) => {
                    const emp = employees.find((e) => e.id === op.employeeId);
                    const diff = op.cashReconciliation?.cashDifference ?? 0;
                    const status = op.cashReconciliation?.differenceStatus ?? 'KLOP';

                    return (
                      <tr key={op.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                        <td className="p-3 text-slate-600 dark:text-slate-300">{op.date}</td>
                        <td className="p-3 font-semibold text-slate-900 dark:text-white font-sans">{emp?.name}</td>
                        <td className="p-3">
                          Rp {((op.cashReconciliation?.systemCashSales ?? 0) + (op.cashReconciliation?.systemNonCashSales ?? 0)).toLocaleString('id-ID')}
                        </td>
                        <td className="p-3">Rp {(op.cashReconciliation?.actualPhysicalCash ?? 0).toLocaleString('id-ID')}</td>
                        <td className="p-3">
                          <span
                            className={`font-bold ${
                              status === 'KLOP'
                                ? 'text-emerald-600'
                                : status === 'MINUS'
                                ? 'text-rose-600'
                                : 'text-amber-600'
                            }`}
                          >
                            {diff >= 0 ? `+Rp ${diff.toLocaleString('id-ID')}` : `-Rp ${Math.abs(diff).toLocaleString('id-ID')}`}
                          </span>
                        </td>
                        <td className="p-3 text-slate-500 font-sans truncate max-w-xs">
                          {op.cashReconciliation?.cashierChronology || '-'}
                        </td>
                        <td className="p-3 font-sans">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                              status === 'KLOP'
                                ? 'bg-emerald-100 text-emerald-700'
                                : status === 'MINUS'
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Violation Modal */}
      {violationModalId && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Catatan Temuan Kelalaian Kas</h3>
            <textarea
              required
              value={violationText}
              onChange={(e) => setViolationText(e.target.value)}
              placeholder="Berikan catatan temuan audit..."
              className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
              rows={3}
            ></textarea>
            <div className="flex gap-2">
              <button
                onClick={() => setViolationModalId(null)}
                className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 py-2.5 rounded-xl text-xs font-medium"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  verifyOperationalReport(violationModalId, 'Temuan Kelalaian', violationText);
                  setViolationModalId(null);
                  setViolationText('');
                }}
                className="flex-1 bg-rose-600 hover:bg-rose-500 text-white py-2.5 rounded-xl text-xs font-medium shadow-lg shadow-rose-600/30"
              >
                Konfirmasi Temuan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
