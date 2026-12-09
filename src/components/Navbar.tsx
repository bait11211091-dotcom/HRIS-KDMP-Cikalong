import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import {
  Bell,
  Sun,
  Moon,
  LogOut,
  ChevronDown,
  UserCheck,
  Shield,
  User as UserIcon,
  Menu,
} from 'lucide-react';

export const Navbar: React.FC<{ onToggleSidebar: () => void }> = ({ onToggleSidebar }) => {
  const { currentUser, logout, darkMode, toggleDarkMode, switchDemoRole, employees } = useHRIS();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 transition-colors">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-tr from-indigo-600 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20">
            N
          </div>
          <div>
            <span className="font-bold text-slate-900 dark:text-white tracking-tight">NusaHR</span>
            <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              Enterprise HRIS
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Ganti Tema"
        >
          {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-4 z-50">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                <h4 className="font-semibold text-sm text-slate-900 dark:text-white">Notifikasi Terbaru</h4>
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">3 Baru</span>
              </div>
              <div className="mt-3 space-y-2.5 max-h-64 overflow-y-auto pr-1 text-xs">
                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl border border-indigo-100 dark:border-indigo-900/50">
                  <div className="font-semibold text-slate-900 dark:text-white">Pengajuan Cuti Disetujui</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">Pengajuan cuti Anda telah disetujui oleh HR Manager.</div>
                </div>
                <div className="p-2.5 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-100 dark:border-amber-900/50">
                  <div className="font-semibold text-slate-900 dark:text-white">Peringatan PKWT</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">Kontrak kerja akan berakhir dalam 25 hari.</div>
                </div>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="font-semibold text-slate-900 dark:text-white">Pengumuman Baru</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">Kebijakan Libur Natal & Tahun Baru 2027 telah dirilis.</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile & Role Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
          >
            <img
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
              alt={currentUser.name}
              className="w-8 h-8 rounded-lg object-cover border border-slate-300 dark:border-slate-600"
            />
            <div className="text-left hidden sm:block">
              <div className="text-xs font-semibold text-slate-900 dark:text-white leading-tight">
                {currentUser.name}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                {currentUser.role === 'manager' ? (
                  <>
                    <Shield className="w-3 h-3 text-indigo-500 inline" /> Manager / HRD
                  </>
                ) : (
                  <>
                    <UserIcon className="w-3 h-3 text-blue-500 inline" /> Karyawan
                  </>
                )}
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 ml-1" />
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl p-2 z-50">
              <div className="p-3 border-b border-slate-100 dark:border-slate-700 mb-2">
                <div className="text-xs text-slate-500 dark:text-slate-400">Masuk sebagai:</div>
                <div className="font-bold text-sm text-slate-900 dark:text-white truncate">
                  {currentUser.name}
                </div>
                <div className="text-xs text-indigo-600 dark:text-indigo-400 font-mono mt-0.5">
                  NIP: {currentUser.nip} • {currentUser.division}
                </div>
              </div>

              <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Ganti Akun Demo Instan
              </div>
              <div className="space-y-1 mb-2">
                {employees.slice(0, 3).map((emp) => (
                  <button
                    key={emp.id}
                    onClick={() => {
                      switchDemoRole(emp.email);
                      setShowDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      currentUser.id === emp.id
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-700/60 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className="truncate">{emp.name}</span>
                    <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      {emp.role}
                    </span>
                  </button>
                ))}
              </div>

              <div className="border-t border-slate-100 dark:border-slate-700 pt-2">
                <button
                  onClick={() => {
                    logout();
                    window.location.reload();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Keluar Sistem</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
