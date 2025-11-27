import React from 'react';

const MemberCard = ({ member }) => {
  const statusColors = {
    Working: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Meeting: 'bg-blue-100 text-blue-700 border-blue-200',
    Break: 'bg-amber-100 text-amber-700 border-amber-200',
    Offline: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/30 transition-all group">
      <div className="flex items-center gap-4">
        <div className="relative">
          <img src={member.avatar} alt={member.name} className="w-12 h-12 rounded-full object-cover" />
          <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
            member.status === 'Offline' ? 'bg-slate-400' : 'bg-emerald-500'
          }`}></span>
        </div>
        <div>
          <h3 className="font-bold text-slate-900">{member.name}</h3>
          <p className="text-xs text-slate-500">{member.role}</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right hidden sm:block">
          <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider">Active Tasks</p>
          <p className="font-bold text-slate-700">{member.tasks.filter(t => t.status !== 'Completed').length}</p>
        </div>
        
        <span className={`px-4 py-1.5 rounded-full text-xs font-bold border ${statusColors[member.status]}`}>
          {member.status}
        </span>
      </div>
    </div>
  );
};

export default MemberCard;