import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateMemberStatus, updateTaskProgress } from '../../redux/slices/membersSlice';
import { Clock, Coffee, Monitor, WifiOff, CheckCircle } from 'lucide-react';

const MemberDashboard = () => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.role); 
  const { members } = useSelector((state) => state.members);
  
  const myData = members.find(m => m.id === 1) || members[0];

  const statuses = [
    { id: 'Working', icon: Monitor, color: 'bg-emerald-500', hover: 'hover:bg-emerald-600' },
    { id: 'Meeting', icon: Clock, color: 'bg-blue-500', hover: 'hover:bg-blue-600' },
    { id: 'Break', icon: Coffee, color: 'bg-amber-500', hover: 'hover:bg-amber-600' },
    { id: 'Offline', icon: WifiOff, color: 'bg-slate-500', hover: 'hover:bg-slate-600' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">What are you working on, {myData.name}?</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {statuses.map((status) => (
            <button
              key={status.id}
              onClick={() => dispatch(updateMemberStatus({ memberId: myData.id, newStatus: status.id }))}
              className={`flex flex-col items-center justify-center w-32 h-32 rounded-2xl transition-all duration-200 border-2 ${
                myData.status === status.id 
                  ? `${status.color} text-white border-transparent shadow-lg scale-105` 
                  : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'
              }`}
            >
              <status.icon size={32} className="mb-2" />
              <span className="font-bold">{status.id}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <CheckCircle className="text-blue-600" size={20}/>
            My Active Tasks
        </h3>
        
        <div className="space-y-6">
          {myData.tasks.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No active tasks. Enjoy your coffee! ☕</p>
          ) : (
            myData.tasks.map((task) => (
              <div key={task.id} className="group border border-slate-100 p-5 rounded-xl hover:border-blue-100 transition-colors">
                <div className="flex justify-between mb-2">
                    <div>
                        <h4 className={`font-bold ${task.status === 'Completed' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                            {task.title}
                        </h4>
                        <p className="text-xs text-slate-400">Due: {task.dueDate}</p>
                    </div>
                    <span className={`text-sm font-bold ${task.progress === 100 ? 'text-emerald-600' : 'text-blue-600'}`}>
                        {task.progress}%
                    </span>
                </div>

                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
                  <div 
                    className={`h-full transition-all duration-500 ${task.progress === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`} 
                    style={{ width: `${task.progress}%` }}
                  ></div>
                </div>

                {task.status !== 'Completed' && (
                  <div className="flex gap-3 justify-end">
                    <button 
                      onClick={() => dispatch(updateTaskProgress({ memberId: myData.id, taskId: task.id, increment: false }))}
                      disabled={task.progress <= 0}
                      className="px-3 py-1 text-xs font-bold text-slate-600 bg-slate-100 rounded hover:bg-slate-200 disabled:opacity-50"
                    >
                      -10%
                    </button>
                    <button 
                      onClick={() => dispatch(updateTaskProgress({ memberId: myData.id, taskId: task.id, increment: true }))}
                      disabled={task.progress >= 100}
                      className="px-3 py-1 text-xs font-bold text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                      +10%
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;