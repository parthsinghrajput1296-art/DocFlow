
import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { LogOut, Stethoscope } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-80 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 flex flex-col hidden xl:flex">
      {/* Brand Header */}
      <div className="h-24 flex items-center px-8 border-b border-gray-100 dark:border-slate-800">
        <div className="flex items-center space-x-3 text-indigo-600 dark:text-indigo-400">
          <Stethoscope className="w-10 h-10" />
          <span className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">DocFlow</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-6 py-10 space-y-3">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => `
              flex items-center px-4 py-3 text-lg font-medium rounded-xl transition-all
              ${isActive 
                ? 'bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 shadow-sm' 
                : 'text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/50 hover:text-gray-900 dark:hover:text-white'}
            `}
          >
            <span className="mr-4">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer Actions */}
      <div className="p-6 border-t border-gray-100 dark:border-slate-800 space-y-2">
        <button className="w-full flex items-center px-4 py-3 text-lg font-medium text-red-600 dark:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
          <LogOut size={24} className="mr-4" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
