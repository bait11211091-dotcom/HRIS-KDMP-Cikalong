/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HRISProvider } from './context/HRISContext';
import { LoginView } from './components/LoginView';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { EmployeesView } from './components/EmployeesView';
import { AttendanceView } from './components/AttendanceView';
import { OperationalView } from './components/OperationalView';
import { RequestsView } from './components/RequestsView';
import { KPIView } from './components/KPIView';
import { PayrollView } from './components/PayrollView';
import { MonthlyReportsView } from './components/MonthlyReportsView';
import { AnnouncementsView } from './components/AnnouncementsView';
import { AuditLogView } from './components/AuditLogView';
import { SettingsView } from './components/SettingsView';

const MainApp: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!isLoggedIn) {
    return <LoginView onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {activeTab === 'dashboard' && <Dashboard setActiveTab={setActiveTab} />}
          {activeTab === 'employees' && <EmployeesView />}
          {activeTab === 'attendance' && <AttendanceView />}
          {activeTab === 'operational' && <OperationalView />}
          {activeTab === 'requests' && <RequestsView />}
          {activeTab === 'kpi' && <KPIView />}
          {activeTab === 'payroll' && <PayrollView />}
          {activeTab === 'reports' && <MonthlyReportsView />}
          {activeTab === 'announcements' && <AnnouncementsView />}
          {activeTab === 'audit' && <AuditLogView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <HRISProvider>
      <MainApp />
    </HRISProvider>
  );
}
