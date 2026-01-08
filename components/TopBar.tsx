
import React from 'react';
import { Search, Bell } from 'lucide-react';

const TopBar: React.FC = () => {
  return (
    <header className="h-20 md:h-24 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between px-8 md:px-12 z-10 transition-colors">
      <div className="flex-1 flex items-center max-w-2xl">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-slate-700 rounded-xl bg-gray-50 dark:bg-slate-800 text-lg placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-700 transition-all dark:text-white"
            placeholder="Search patients, records, or appointments..."
          />
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <button className="p-3 text-gray-400 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 relative transition-colors">
          <Bell size={28} />
          <span className="absolute top-3 right-3 block h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white dark:border-slate-900"></span>
        </button>
        
        <div className="flex items-center space-x-4 border-l border-gray-200 dark:border-slate-800 pl-6 ml-2">
          <div className="text-right hidden sm:block">
            <p className="text-lg font-bold text-gray-900 dark:text-white">Dr. Sarah Miller</p>
            <p className="text-sm text-gray-500 dark:text-slate-400">Cardiology Dept.</p>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold border border-indigo-200 dark:border-indigo-800 text-xl shadow-sm">
            SM
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
