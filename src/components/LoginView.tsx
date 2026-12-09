import React, { useState } from 'react';
import { useHRIS } from '../context/HRISContext';
import { ShieldCheck, User, Lock, ArrowRight, Sparkles, Building2, AlertCircle } from 'lucide-react';

export const LoginView: React.FC<{ onLoginSuccess: () => void }> = ({ onLoginSuccess }) => {
  const { login, employees, switchDemoRole } = useHRIS();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(email);
    if (success) {
      onLoginSuccess();
    } else {
      const emp = employees.find((x) => x.email.toLowerCase() === email.toLowerCase());
      if (emp && emp.contractStatus === 'Nonaktif') {
        setError('Akses Ditolak: Karyawan berstatus Nonaktif.');
      } else {
        setError('Email atau NIP tidak ditemukan. Silakan gunakan akun demo 1-klik di bawah.');
      }
    }
  };

  const handleDemoClick = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo123');
    const success = login(demoEmail);
    if (success) {
      onLoginSuccess();
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative gradient background elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-slate-800/90 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl p-8 z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-2xl shadow-lg shadow-indigo-500/30 mb-4 text-white">
            <Building2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">NusaHR Enterprise</h1>
          <p className="text-sm text-slate-400 mt-1">Sistem HRIS Terintegrasi • Zero-Waste & Risk-Control</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-950/50 border border-red-500/50 text-red-300 p-3 rounded-xl flex items-center gap-3 text-sm">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLoginSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Email Perusahaan / NIP
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="manager@nusahr.id atau budi@nusahr.id"
                className="w-full pl-10 pr-4 py-3 bg-slate-900/60 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Password Akses
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-900/60 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-medium py-3 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>Masuk ke Sistem</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-700/80">
          <div className="flex items-center gap-2 mb-3 text-xs font-medium text-indigo-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Panel Akses Demo Cepat (1-Klik)</span>
          </div>
          <div className="grid grid-cols-1 gap-2.5">
            <button
              onClick={() => handleDemoClick('manager@nusahr.id')}
              className="flex items-center justify-between p-3 bg-indigo-950/40 hover:bg-indigo-900/50 border border-indigo-500/30 rounded-xl text-left transition-all cursor-pointer group"
            >
              <div>
                <div className="text-xs font-semibold text-white group-hover:text-indigo-300">
                  Dewi Lestari (HR Manager)
                </div>
                <div className="text-[11px] text-slate-400">manager@nusahr.id • Full Akses HRIS</div>
              </div>
              <span className="text-xs bg-indigo-600 text-white px-2 py-1 rounded-md font-medium">Manager</span>
            </button>

            <button
              onClick={() => handleDemoClick('budi@nusahr.id')}
              className="flex items-center justify-between p-3 bg-slate-900/40 hover:bg-slate-900/70 border border-slate-700 rounded-xl text-left transition-all cursor-pointer group"
            >
              <div>
                <div className="text-xs font-semibold text-white group-hover:text-blue-300">
                  Budi Santoso (Senior Engineer)
                </div>
                <div className="text-[11px] text-slate-400">budi@nusahr.id • ESS & Kinerja Baik</div>
              </div>
              <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-md font-medium">Karyawan</span>
            </button>

            <button
              onClick={() => handleDemoClick('siti@nusahr.id')}
              className="flex items-center justify-between p-3 bg-amber-950/40 hover:bg-amber-900/50 border border-amber-500/30 rounded-xl text-left transition-all cursor-pointer group"
            >
              <div>
                <div className="text-xs font-semibold text-white group-hover:text-amber-300">
                  Siti Rahmawati (Marketing - PIP)
                </div>
                <div className="text-[11px] text-slate-400">siti@nusahr.id • Kasus Grade D & PIP Aktif</div>
              </div>
              <span className="text-xs bg-amber-600 text-white px-2 py-1 rounded-md font-medium">PIP Aktif</span>
            </button>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Zero-Waste & Strict Risk-Control Enforced</span>
        </div>
      </div>
    </div>
  );
};
