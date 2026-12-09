import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import { RequestItem, RequestType } from '../types/hris';
import {
  FileText,
  Plus,
  CheckCircle2,
  XCircle,
  Calendar,
  Clock,
  DollarSign,
  AlertCircle,
  X,
} from 'lucide-react';

export const RequestsView: React.FC = () => {
  const {
    requests,
    employees,
    currentUser,
    currentRole,
    submitRequest,
    approveRequest,
    rejectRequest,
  } = useHRIS();

  const [activeTab, setActiveTab] = useState<'semua' | 'cuti' | 'lembur' | 'reimburse'>('semua');
  const [showAddModal, setShowAddModal] = useState(false);
  const [rejectModalId, setRejectModalId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form state
  const [type, setType] = useState<RequestType>('Cuti');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [durationDays, setDurationDays] = useState(1);
  const [startTime, setStartTime] = useState('17:30');
  const [endTime, setEndTime] = useState('21:30');
  const [durationHours, setDurationHours] = useState(4);
  const [reason, setReason] = useState('');
  const [reimburseCategory, setReimburseCategory] = useState('Transport Klien');
  const [amount, setAmount] = useState(250000);
  const [referenceNo, setReferenceNo] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const res = submitRequest({
      employeeId: currentUser.id,
      type,
      startDate,
      endDate: type === 'Cuti' ? endDate : undefined,
      durationDays: type === 'Cuti' ? durationDays : undefined,
      startTime: type === 'Lembur' ? startTime : undefined,
      endTime: type === 'Lembur' ? endTime : undefined,
      durationHours: type === 'Lembur' ? durationHours : undefined,
      reason,
      reimburseCategory: type === 'Reimbursement' ? reimburseCategory : undefined,
      amount: type === 'Reimbursement' ? amount : undefined,
      referenceNo: type === 'Reimbursement' ? referenceNo : undefined,
    });

    setFeedback({ type: res.success ? 'success' : 'error', text: res.message });
    if (res.success) {
      setShowAddModal(false);
      setReason('');
    }
  };

  const filteredRequests = requests.filter((r) => {
    if (currentRole === 'employee' && r.employeeId !== currentUser.id) return false;
    if (activeTab === 'cuti' && r.type !== 'Cuti' && r.type !== 'Izin' && r.type !== 'Sakit') return false;
    if (activeTab === 'lembur' && r.type !== 'Lembur') return false;
    if (activeTab === 'reimburse' && r.type !== 'Reimbursement') return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Pengajuan & Approval Satu Pintu</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Validasi Konflik Otomatis • Cuti, Lembur, & Reimbursement Terintegrasi Payroll
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 cursor-pointer transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Pengajuan Baru</span>
        </button>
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

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 text-xs font-medium overflow-x-auto">
        {[
          { id: 'semua', label: 'Semua Pengajuan' },
          { id: 'cuti', label: 'Cuti & Izin' },
          { id: 'lembur', label: 'Lembur (Overtime)' },
          { id: 'reimburse', label: 'Reimbursement' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 font-semibold'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Requests List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRequests.map((req) => {
          const emp = employees.find((e) => e.id === req.employeeId);
          return (
            <div
              key={req.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900 dark:text-white">
                  {emp?.name || 'Karyawan'} • <span className="text-indigo-600 dark:text-indigo-400">{req.type}</span>
                </span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    req.status === 'Disetujui'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : req.status === 'Ditolak'
                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  }`}
                >
                  {req.status}
                </span>
              </div>

              <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                <div>
                  <span className="text-slate-400">Tanggal:</span> {req.startDate} {req.endDate ? `s/d ${req.endDate}` : ''}
                </div>
                {req.durationHours && (
                  <div>
                    <span className="text-slate-400">Durasi Lembur:</span> {req.durationHours} Jam ({req.startTime} - {req.endTime})
                  </div>
                )}
                {req.amount && (
                  <div>
                    <span className="text-slate-400">Nominal:</span> Rp {req.amount.toLocaleString('id-ID')} ({req.reimburseCategory})
                  </div>
                )}
                <div className="italic bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700/60 mt-2">
                  "{req.reason}"
                </div>
              </div>

              {currentRole === 'manager' && req.status === 'Pending' && (
                <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => approveRequest(req.id)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs py-2 rounded-xl font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-emerald-600/20"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Setujui (Sync Otomatis)</span>
                  </button>
                  <button
                    onClick={() => setRejectModalId(req.id)}
                    className="flex-1 bg-rose-600 hover:bg-rose-500 text-white text-xs py-2 rounded-xl font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-rose-600/20"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Tolak</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Request Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-lg shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Buat Pengajuan Baru</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Jenis Pengajuan</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                >
                  <option value="Cuti">Cuti Tahunan (Validasi Sisa Kuota 12 Hari)</option>
                  <option value="Izin">Izin / Sakit</option>
                  <option value="Lembur">Lembur (Overtime)</option>
                  <option value="Reimbursement">Reimbursement Biaya</option>
                </select>
              </div>

              {(type === 'Cuti' || type === 'Izin' || type === 'Sakit') && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Tanggal Mulai</label>
                    <input
                      type="date"
                      required
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Jumlah Hari Kerja</label>
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={durationDays}
                      onChange={(e) => setDurationDays(Number(e.target.value))}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              )}

              {type === 'Lembur' && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Tanggal Lembur</label>
                    <input
                      type="date"
                      required
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Jam Mulai</label>
                      <input
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Jam Selesai</label>
                      <input
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Durasi (Jam)</label>
                      <input
                        type="number"
                        value={durationHours}
                        onChange={(e) => setDurationHours(Number(e.target.value))}
                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {type === 'Reimbursement' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Kategori</label>
                    <input
                      type="text"
                      value={reimburseCategory}
                      onChange={(e) => setReimburseCategory(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Nominal (Rp)</label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Alasan / Uraian Tugas</label>
                <textarea
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Berikan alasan atau detail pekerjaan secara transparan..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  rows={3}
                ></textarea>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 py-2.5 rounded-xl font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-600/30"
                >
                  Kirim Pengajuan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {rejectModalId && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Alasan Penolakan Pengajuan</h3>
            <textarea
              required
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Berikan alasan penolakan secara jelas..."
              className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
              rows={3}
            ></textarea>
            <div className="flex gap-2">
              <button
                onClick={() => setRejectModalId(null)}
                className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 py-2.5 rounded-xl text-xs font-medium"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  rejectRequest(rejectModalId, rejectionReason);
                  setRejectModalId(null);
                  setRejectionReason('');
                }}
                className="flex-1 bg-rose-600 hover:bg-rose-500 text-white py-2.5 rounded-xl text-xs font-medium shadow-lg shadow-rose-600/30"
              >
                Konfirmasi Tolak
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
