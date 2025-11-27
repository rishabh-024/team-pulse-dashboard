import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Users, Clock, Coffee, WifiOff, Calendar, ChevronRight, Filter, ArrowUpDown, X } from 'lucide-react';
import MemberCard from './MemberCard';
import AssignTaskModal from './AssignTaskModal';
import StatsChart from './StatsChart';

const LeadDashboard = () => {
  const { members } = useSelector((state) => state.members);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  
  const [statusFilter, setStatusFilter] = useState('All'); 
  const [sortBy, setSortBy] = useState('tasks');

  const stats = {
    working: members.filter(m => m.status === 'Working').length,
    meeting: members.filter(m => m.status === 'Meeting').length,
    break: members.filter(m => m.status === 'Break').length,
    offline: members.filter(m => m.status === 'Offline').length,
  };

  const filteredMembers = useMemo(() => {
    let result = [...members];

    if (statusFilter !== 'All') {
      result = result.filter(m => m.status === statusFilter);
    }

    result.sort((a, b) => {
      if (sortBy === 'tasks') {
        const aTasks = a.tasks.filter(t => t.status !== 'Completed').length;
        const bTasks = b.tasks.filter(t => t.status !== 'Completed').length;
        return bTasks - aTasks;
      } else {
        return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [members, statusFilter, sortBy]);

  const upcomingTasks = members
    .flatMap(member => 
      member.tasks.filter(t => t.status !== 'Completed').map(task => ({ ...task, assignee: member }))
    )
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          icon={Users} label="Working" count={stats.working} color="bg-emerald-500" 
          isActive={statusFilter === 'Working'} 
          onClick={() => setStatusFilter(statusFilter === 'Working' ? 'All' : 'Working')}
        />
        <StatCard 
          icon={Clock} label="In Meeting" count={stats.meeting} color="bg-blue-500" 
          isActive={statusFilter === 'Meeting'} 
          onClick={() => setStatusFilter(statusFilter === 'Meeting' ? 'All' : 'Meeting')}
        />
        <StatCard 
          icon={Coffee} label="On Break" count={stats.break} color="bg-amber-500" 
          isActive={statusFilter === 'Break'} 
          onClick={() => setStatusFilter(statusFilter === 'Break' ? 'All' : 'Break')}
        />
        <StatCard 
          icon={WifiOff} label="Offline" count={stats.offline} color="bg-slate-500" 
          isActive={statusFilter === 'Offline'} 
          onClick={() => setStatusFilter(statusFilter === 'Offline' ? 'All' : 'Offline')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-slate-800">Team Status</h2>
              {statusFilter !== 'All' && (
                <span className="flex items-center gap-1 text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                  Filter: {statusFilter} 
                  <button onClick={() => setStatusFilter('All')} className="hover:text-red-500"><X size={12}/></button>
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg border border-slate-200">
                <ArrowUpDown size={14} className="text-slate-400" />
                <select 
                  className="bg-transparent text-sm font-medium text-slate-600 outline-none cursor-pointer"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="tasks">Sort by Workload</option>
                  <option value="name">Sort by Name</option>
                </select>
              </div>

              <button 
                onClick={() => setIsTaskModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm shadow-blue-200 whitespace-nowrap"
              >
                + Assign Task
              </button>
            </div>
          </div>

          <div className="space-y-4 flex-1">
            {filteredMembers.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Filter size={48} className="mx-auto mb-3 opacity-20" />
                <p>No members found with status "{statusFilter}"</p>
                <button onClick={() => setStatusFilter('All')} className="text-blue-600 text-sm font-bold mt-2 hover:underline">Clear Filter</button>
              </div>
            ) : (
              filteredMembers.map(member => (
                <MemberCard key={member.id} member={member} />
              ))
            )}
          </div>
        </div>

        <div className="space-y-8">
          <StatsChart />
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 h-fit">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="text-indigo-500" size={20} />
                <h2 className="text-xl font-bold text-slate-800">Deadlines</h2>
              </div>
              <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">Next 5</span>
            </div>
            <div className="space-y-4">
              {upcomingTasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-50 hover:bg-slate-50 hover:border-slate-100 transition-colors group">
                    <div className="flex flex-col items-center justify-center w-12 h-12 bg-slate-100 rounded-lg text-slate-600 group-hover:bg-white group-hover:shadow-sm transition-all">
                      <span className="text-xs font-bold uppercase">{new Date(task.dueDate).toLocaleString('default', { month: 'short' })}</span>
                      <span className="text-lg font-bold leading-none">{new Date(task.dueDate).getDate()}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-800 truncate">{task.title}</h4>
                      <div className="flex items-center gap-1.5 mt-1">
                        <img src={task.assignee.avatar} alt="Avatar" className="w-4 h-4 rounded-full" />
                        <span className="text-xs text-slate-500 truncate">{task.assignee.name}</span>
                      </div>
                    </div>
                  </div>
              ))}
              {upcomingTasks.length === 0 && <p className="text-slate-400 text-sm text-center">No upcoming tasks.</p>}
            </div>
          </div>
        </div>
      </div>
      
      {isTaskModalOpen && <AssignTaskModal onClose={() => setIsTaskModalOpen(false)} />}
    </div>
  );
};

const StatCard = ({ icon: Icon, label, count, color, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full text-left bg-white p-6 rounded-2xl shadow-sm border transition-all duration-200 flex items-center gap-4 group 
    ${isActive ? 'border-blue-500 ring-2 ring-blue-100 transform scale-[1.02]' : 'border-slate-100 hover:border-blue-200 hover:shadow-md'}`}
  >
    <div className={`p-4 rounded-xl ${color} bg-opacity-10 group-hover:bg-opacity-20 transition-all`}>
      <Icon className={color.replace('bg-', 'text-')} size={24} />
    </div>
    <div>
      <p className="text-slate-500 text-sm font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-900">{count}</p>
    </div>
  </button>
);

export default LeadDashboard;