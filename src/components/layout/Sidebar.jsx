import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { Home, Users, ClipboardList, BarChart2, Settings, LogOut, ToggleLeft } from 'lucide-react';
import { switchRole } from '../../redux/slices/roleSlice';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', to: '/', icon: Home },
  { id: 'members', label: 'Members', to: '/members', icon: Users },
  { id: 'tasks', label: 'Tasks', to: '/tasks', icon: ClipboardList },
  { id: 'reports', label: 'Reports', to: '/reports', icon: BarChart2 },
  { id: 'settings', label: 'Settings', to: '/settings', icon: Settings },
];

const Sidebar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { currentRole = 'Team Lead', currentUser = { name: 'User', avatar: '' } } = useSelector((state) => state.role || {});

  const handleRoleToggle = () => {
    const next = currentRole === 'Team Lead' ? 'Team Member' : 'Team Lead';
    dispatch(switchRole(next));
  };

  return (
    <aside className="w-20 md:w-72 min-h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 px-3 py-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 px-2 mb-6">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-600 to-emerald-400 text-white font-bold">
            TPD
          </div>
          <div className="hidden md:block">
            <h1 className="text-sm font-bold text-slate-900 dark:text-white">Team Pulse</h1>
            <p className="text-xs text-slate-500">Dashboard</p>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const ActiveIcon = item.icon;
            const isActive = location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to));
            return (
              <Link
                key={item.id}
                to={item.to}
                className={`group flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive ? 'bg-slate-100 dark:bg-slate-800 shadow-sm' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <ActiveIcon size={18} className={`text-slate-600 group-hover:text-slate-800 dark:text-slate-300`} />
                <span className="hidden md:block text-sm font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="my-6 border-t border-slate-100 dark:border-slate-800" />

        <div className="px-2 space-y-3">
          <div className="flex items-center gap-3">
            <img src={currentUser.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(currentUser.name || 'user')}`} alt="avatar" className="w-10 h-10 rounded-full object-cover" />
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">{currentUser.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{currentRole}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRoleToggle}
              className="flex items-center gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg w-full hover:scale-[1.01] transition-transform"
              aria-pressed={currentRole === 'Team Lead'}
              aria-label="Toggle role"
              title={`Switch to ${currentRole === 'Team Lead' ? 'Team Member' : 'Team Lead'}`}
            >
              <ToggleLeft size={16} className="text-white" />
              <span className="hidden md:inline text-sm font-medium text-white">Switch Role</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-2">
        <Link to="/logout" className="group flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50">
          <LogOut size={18} className="text-white"/>
          <span className="hidden md:block text-sm font-medium text-slate-700 dark:text-slate-200 ">Sign out</span>
        </Link>
        <p className="hidden md:block mt-3 text-xs text-slate-400">v1.0 • Frontend</p>
      </div>
    </aside>
  );
};

export default Sidebar;
