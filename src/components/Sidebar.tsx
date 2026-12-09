import React from 'react';
import { useHRIS } from '../context/HRISContext';
import {
  LayoutDashboard,
  Users,
  Clock,
  FileText,
  Target,
  DollarSign,
  Megaphone,
  ShieldAlert,
  Settings,
  X,
  ClipboardCheck,
  FileSpreadsheet,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, onClose }) => {
  const { currentRole } = useHRIS();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Utama', icon: LayoutDashboard, roles: ['manager', 'employee'] },
    { id: 'employees', label: 'Data Karyawan', icon: Users, roles: ['manager', 'employee'] },
    { id: 'attendance', label: 'Shift & Absensi', icon: Clock, roles: ['manager', 'employee'] },
    { id: 'operational', label: 'Operasional & Checklist', icon: ClipboardCheck, roles: ['manager', 'employee'] },
    { id: 'requests', label: 'Pengajuan & Approval', icon: FileText, roles: ['manager', 'employee'] },
    { id: 'kpi', label: 'KPI & Rapor PIP', icon: Target, roles: ['manager', 'employee'] },
    { id: 'payroll', label: 'Penggajian (Payroll)', icon: DollarSign, roles: ['manager', 'employee'] },
    { id: 'reports', label: 'Pusat Laporan Bulanan', icon: FileSpreadsheet, roles: ['manager'] },
    { id: 'announcements', label: 'Pengumuman', icon: Megaphone, roles: ['manager', 'employee'] },
    { id: 'audit', label: 'Audit Log Keamanan', icon: ShieldAlert, roles: ['manager'] },
    { id: 'settings', label: 'Pengaturan & Backup', icon: Settings, roles: ['manager'] },
  ];

  const filteredItems = menuItems.filter((item) => item.roles.includes(currentRole));

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 md:hidden"
        ></div>
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-50 transform transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between md:hidden">
          <span className="font-bold text-slate-900 dark:text-white">Menu Navigasi</span>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto space-y-1">
          <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-3 mb-2">
            Modul Utama ({currentRole === 'manager' ? 'Manager Mode' : 'ESS Karyawan'})
          </div>

          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200 dark:border-slate-700/60">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">NusaHR v2.5 Enterprise</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Zero-Waste & Risk-Control Active</div>
          </div>
        </div>
      </aside>
    </>
  );
};
