import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { switchRole } from '../../redux/slices/roleSlice'; // Adjust path if needed
import { Bell, Search } from 'lucide-react';

const Header = () => {
  const dispatch = useDispatch();
  const { currentRole, currentUser } = useSelector((state) => state.role);

  const handleRoleToggle = () => {
    const newRole = currentRole === 'Team Lead' ? 'Team Member' : 'Team Lead';
    dispatch(switchRole(newRole));
  };

  return (
    <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shadow-sm">
      
      <div className="relative hidden md:block w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search tasks, members..." 
          className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 
             border-none focus:ring-2 focus:ring-blue-500 outline-none 
             text-white placeholder:text-slate-400"
        />
      </div>

      <div className="flex items-center gap-6">
        
        <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 p-1 rounded-full">
          <button 
            onClick={() => dispatch(switchRole('Team Lead'))}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              currentRole === 'Team Lead' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500'
            }`}
          >
            Team Lead
          </button>
          <button 
            onClick={() => dispatch(switchRole('Team Member'))}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              currentRole === 'Team Member' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-500'
            }`}
          >
            Member
          </button>
        </div>

        <button className="relative text-slate-500 hover:text-blue-600">
          <Bell size={24} />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-slate-900 dark:text-white">{currentUser.name}</p>
            <p className="text-xs text-slate-500">{currentRole}</p>
          </div>
          <img 
            src={currentUser.avatar} 
            alt="Profile" 
            className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;