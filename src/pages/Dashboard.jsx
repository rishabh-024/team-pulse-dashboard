import React from 'react';
import { useSelector } from 'react-redux';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import LeadDashboard from '../components/dashboard/LeadDashboard';
import MemberDashboard from '../components/dashboard/MemberDashboard';

const Dashboard = () => {
  const { currentRole } = useSelector((state) => state.role);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {currentRole === 'Team Lead' ? <LeadDashboard /> : <MemberDashboard />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;