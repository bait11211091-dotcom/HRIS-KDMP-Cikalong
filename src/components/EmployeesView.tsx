import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import { Employee, Division, ContractStatus, Role } from '../types/hris';
import {
  Users,
  Search,
  Plus,
  Shield,
  User as UserIcon,
  Calendar,
  DollarSign,
  FileText,
  Clock,
  Target,
  Edit,
  UserX,
  CheckCircle2,
  X,
  AlertCircle,
} from 'lucide-react';

export const EmployeesView: React.FC = () => {
  const {
    employees,
    shifts,
    attendance,
    kpis,
    payrolls,
    addEmployee,
    updateEmployee,
    setEmployeeStatus,
    currentRole,
  } = useHRIS();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDivision, setSelectedDivision] = useState<string>('All');
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(employees[0]);
  const [activeTab, setActiveTab] = useState<'profile' | 'attendance' | 'kpi' | 'payroll'>('profile');

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showStopModal, setShowStopModal] = useState(false);
  const [stopReason, setStopReason] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    division: 'IT' as Division,
    position: '',
    contractStatus: 'PKWT (Kontrak)' as ContractStatus,
    joinDate: new Date().toISOString().split('T')[0],
    endDate: '',
    shiftId: shifts[0]?.id || 'shift-1',
    basicSalary: 7000000,
    fixedAllowance: 1500000,
    role: 'employee' as Role,
  });

  const filteredEmployees = employees.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.nip.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiv = selectedDivision === 'All' || e.division === selectedDivision;
    return matchesSearch && matchesDiv;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addEmployee(formData);
    setShowAddModal(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      division: 'IT',
      position: '',
      contractStatus: 'PKWT (Kontrak)',
      joinDate: new Date().toISOString().split('T')[0],
      endDate: '',
      shiftId: shifts[0]?.id || 'shift-1',
      basicSalary: 7000000,
      fixedAllowance: 1500000,
      role: 'employee',
    });
  };

  const handleStopConfirm = () => {
    if (!selectedEmp) return;
    setEmployeeStatus(selectedEmp.id, 'Nonaktif', stopReason);
    setShowStopModal(false);
    setStopReason('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Manajemen Data Karyawan</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Database Karyawan Enterprise • Zero-Waste Soft-Delete & Integritas Audit
          </p>
        </div>
        {currentRole === 'manager' && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 cursor-pointer transition-all self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Karyawan Baru</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Employee List Column */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col h-[700px]">
          <div className="space-y-3 mb-4">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari NIP, Nama, atau Email..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex gap-1 overflow-x-auto pb-1 text-xs">
              {['All', 'Operasional', 'Marketing', 'Keuangan', 'IT', 'Produksi'].map((div) => (
                <button
                  key={div}
                  onClick={() => setSelectedDivision(div)}
                  className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
                    selectedDivision === div
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {div}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {filteredEmployees.map((emp) => {
              const isSelected = selectedEmp?.id === emp.id;
              return (
                <div
                  key={emp.id}
                  onClick={() => setSelectedEmp(emp)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-indigo-50/80 dark:bg-indigo-950/60 border-indigo-500/50 shadow-sm'
                      : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <img
                    src={emp.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
                    alt={emp.name}
                    className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-slate-900 dark:text-white truncate">
                        {emp.name}
                      </span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                          emp.contractStatus === 'Nonaktif'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {emp.nip}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {emp.position} • {emp.division}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Employee Detailed Tabbed View */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col h-[700px] overflow-hidden">
          {selectedEmp ? (
            <div className="flex flex-col h-full">
              {/* Top Profile Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedEmp.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
                    alt={selectedEmp.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/30 shadow-md"
                  />
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedEmp.name}</h2>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedEmp.position} • <span className="font-semibold text-indigo-600 dark:text-indigo-400">{selectedEmp.division}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          selectedEmp.contractStatus === 'Nonaktif'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        }`}
                      >
                        {selectedEmp.contractStatus}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">
                        {selectedEmp.nip}
                      </span>
                    </div>
                  </div>
                </div>

                {currentRole === 'manager' && selectedEmp.contractStatus !== 'Nonaktif' && (
                  <button
                    onClick={() => setShowStopModal(true)}
                    className="self-start sm:self-auto bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900 px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <UserX className="w-4 h-4" />
                    <span>Nonaktifkan Karyawan</span>
                  </button>
                )}
              </div>

              {/* Tabs Navigation */}
              <div className="flex border-b border-slate-200 dark:border-slate-800 mt-4 text-xs font-medium">
                {[
                  { id: 'profile', label: 'Data & Kontrak', icon: FileText },
                  { id: 'attendance', label: 'Log Absensi', icon: Clock },
                  { id: 'kpi', label: 'Rapor KPI & PIP', icon: Target },
                  { id: 'payroll', label: 'Arsip Slip Gaji', icon: DollarSign },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors cursor-pointer ${
                        isActive
                          ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-semibold'
                          : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto pt-4 space-y-4">
                {activeTab === 'profile' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1">
                      <span className="text-slate-400">Email Perusahaan</span>
                      <div className="font-semibold text-slate-900 dark:text-white">{selectedEmp.email}</div>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1">
                      <span className="text-slate-400">No. Telepon / WhatsApp</span>
                      <div className="font-semibold text-slate-900 dark:text-white">{selectedEmp.phone}</div>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1">
                      <span className="text-slate-400">Tanggal Masuk (Join Date)</span>
                      <div className="font-semibold text-slate-900 dark:text-white">{selectedEmp.joinDate}</div>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1">
                      <span className="text-slate-400">Akhir Kontrak (PKWT)</span>
                      <div className="font-semibold text-slate-900 dark:text-white">{selectedEmp.endDate || 'Tetap (PKWTT)'}</div>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1">
                      <span className="text-slate-400">Gaji Pokok</span>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        Rp {selectedEmp.basicSalary.toLocaleString('id-ID')}
                      </div>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1">
                      <span className="text-slate-400">Tunjangan Tetap</span>
                      <div className="font-semibold text-slate-900 dark:text-white">
                        Rp {selectedEmp.fixedAllowance.toLocaleString('id-ID')}
                      </div>
                    </div>
                    {selectedEmp.contractStatus === 'Nonaktif' && (
                      <div className="sm:col-span-2 p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl space-y-1">
                        <span className="text-rose-600 font-bold">Keterangan Pemberhentian / Nonaktif</span>
                        <div className="text-slate-700 dark:text-slate-300">
                          Tanggal: {selectedEmp.stopDate} • Alasan: {selectedEmp.stopReason || 'Keluar / Resign'}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'attendance' && (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Riwayat Absensi 14 Hari Terakhir
                    </div>
                    {attendance
                      .filter((a) => a.employeeId === selectedEmp.id)
                      .slice(0, 10)
                      .map((att) => (
                        <div
                          key={att.id}
                          className="p-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between text-xs"
                        >
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">{att.date}</div>
                            <div className="text-[11px] text-slate-500">
                              {att.workMode} • {att.locationNote || 'Kantor Pusat'}
                            </div>
                          </div>
                          <div className="text-right">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                att.status === 'Tepat Waktu'
                                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                              }`}
                            >
                              {att.status} {att.lateMinutes > 0 ? `(${att.lateMinutes}m)` : ''}
                            </span>
                            <div className="text-[11px] font-mono text-slate-500 mt-1">
                              {att.clockIn || '--:--'} - {att.clockOut || '--:--'}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                )}

                {activeTab === 'kpi' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Rapor KPI & Status PIP
                    </div>
                    {kpis
                      .filter((k) => k.employeeId === selectedEmp.id)
                      .map((kpi) => (
                        <div
                          key={kpi.id}
                          className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl space-y-3 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900 dark:text-white">Periode: {kpi.month}</span>
                            <span
                              className={`px-2 py-0.5 rounded font-bold ${
                                kpi.grade === 'Grade D'
                                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                                  : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                              }`}
                            >
                              Skor: {kpi.totalScore} ({kpi.grade})
                            </span>
                          </div>
                          {kpi.isPIP && (
                            <div className="p-3 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900 rounded-xl space-y-1">
                              <span className="font-bold text-amber-800 dark:text-amber-300">Status: Dalam Pembinaan (PIP 30 Hari)</span>
                              <div className="text-[11px] text-slate-600 dark:text-slate-400">
                                Bonus kinerja dibekukan sementara menunggu evaluasi mingguan.
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                )}

                {activeTab === 'payroll' && (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Arsip Slip Gaji Resmi
                    </div>
                    {payrolls
                      .filter((p) => p.employeeId === selectedEmp.id)
                      .map((pay) => (
                        <div
                          key={pay.id}
                          className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between text-xs"
                        >
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white">Periode {pay.month}</div>
                            <div className="text-[11px] text-slate-500">
                              Net Salary: Rp {pay.netSalary.toLocaleString('id-ID')}
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 font-medium">
                            {pay.status}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-400 text-xs">
              Pilih karyawan dari daftar sebelah kiri.
            </div>
          )}
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-lg shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Tambah Karyawan Baru</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Misal: Andi Wijaya, S.Kom"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Email Perusahaan</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="andi@nusahr.id"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">No. HP / WhatsApp</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="08123456789"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Divisi</label>
                  <select
                    value={formData.division}
                    onChange={(e) => setFormData({ ...formData, division: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option value="Operasional">Operasional</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Keuangan">Keuangan</option>
                    <option value="IT">IT</option>
                    <option value="Produksi">Produksi</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Jabatan (Position)</label>
                  <input
                    type="text"
                    required
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="Frontend Engineer"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Status Kontrak</label>
                  <select
                    value={formData.contractStatus}
                    onChange={(e) => setFormData({ ...formData, contractStatus: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option value="PKWTT (Tetap)">PKWTT (Tetap)</option>
                    <option value="PKWT (Kontrak)">PKWT (Kontrak)</option>
                    <option value="Probation">Probation</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Peran Akses</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option value="employee">Karyawan (ESS)</option>
                    <option value="manager">Manager / HRD</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Gaji Pokok (Rp)</label>
                  <input
                    type="number"
                    required
                    value={formData.basicSalary}
                    onChange={(e) => setFormData({ ...formData, basicSalary: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-300 mb-1">Tunjangan Tetap (Rp)</label>
                  <input
                    type="number"
                    required
                    value={formData.fixedAllowance}
                    onChange={(e) => setFormData({ ...formData, fixedAllowance: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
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
                  Simpan Karyawan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stop / Nonaktif Modal */}
      {showStopModal && selectedEmp && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Konfirmasi Nonaktifkan Karyawan</h3>
            <p className="text-xs text-slate-500">
              Karyawan <span className="font-bold text-slate-900 dark:text-white">{selectedEmp.name}</span> akan dinonaktifkan (tidak bisa login). Riwayat absensi & slip gaji tetap tersimpan untuk audit (Soft-Delete).
            </p>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Alasan Berhenti / Nonaktif</label>
              <textarea
                value={stopReason}
                onChange={(e) => setStopReason(e.target.value)}
                placeholder="Misal: Resign atas kemauan sendiri / Habis Kontrak"
                className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                rows={3}
              ></textarea>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowStopModal(false)}
                className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 py-2.5 rounded-xl text-xs font-medium"
              >
                Batal
              </button>
              <button
                onClick={handleStopConfirm}
                className="flex-1 bg-rose-600 hover:bg-rose-500 text-white py-2.5 rounded-xl text-xs font-medium shadow-lg shadow-rose-600/30"
              >
                Ya, Nonaktifkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
