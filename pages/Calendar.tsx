
import React from 'react';
import { MOCK_APPOINTMENTS } from '../constants';
import { ChevronLeft, ChevronRight, Clock, MapPin, User, MoreVertical, Plus } from 'lucide-react';

const CalendarPage: React.FC = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = 10;
  
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Schedule</h1>
          <p className="text-lg text-gray-500 dark:text-slate-400 mt-2">Monday, February 10, 2025</p>
        </div>
        <div className="flex items-center space-x-3">
            <button className="p-3 border border-gray-200 dark:border-slate-800 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors text-gray-600 dark:text-slate-400">
                <ChevronLeft size={24} />
            </button>
            <button className="px-6 py-3 font-bold text-gray-700 dark:text-white border border-gray-200 dark:border-slate-800 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                Today
            </button>
            <button className="p-3 border border-gray-200 dark:border-slate-800 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors text-gray-600 dark:text-slate-400">
                <ChevronRight size={24} />
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
        {/* Weekly Strip */}
        <div className="xl:col-span-3 space-y-10">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm flex justify-between">
                {days.map((day, i) => {
                    const date = today - 1 + i;
                    const isToday = date === today;
                    return (
                        <div key={day} className={`flex flex-col items-center p-4 rounded-2xl transition-all cursor-pointer ${isToday ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/30' : 'hover:bg-gray-50 dark:hover:bg-slate-800'}`}>
                            <span className={`text-sm font-bold uppercase tracking-widest ${isToday ? 'text-indigo-100' : 'text-gray-400'}`}>{day}</span>
                            <span className="text-3xl font-extrabold mt-1">{date}</span>
                        </div>
                    );
                })}
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Daily Queue</h3>
                    <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white">
                        <MoreVertical size={24} />
                    </button>
                </div>
                <div className="divide-y divide-gray-100 dark:divide-slate-800">
                    {MOCK_APPOINTMENTS.map((apt, i) => (
                        <div key={i} className="p-8 flex items-center space-x-8 hover:bg-gray-50/50 dark:hover:bg-slate-800/20 transition-colors group cursor-pointer">
                            <div className="w-32">
                                <span className="text-xl font-bold text-gray-900 dark:text-white">{apt.time}</span>
                            </div>
                            <div className="h-14 w-1 bg-indigo-100 dark:bg-slate-800 rounded-full group-hover:bg-indigo-500 transition-colors"></div>
                            <div className="flex-1 flex items-center justify-between">
                                <div className="space-y-1">
                                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white">{apt.patient}</h4>
                                    <div className="flex items-center space-x-4 text-gray-500 dark:text-slate-400">
                                        <div className="flex items-center"><Clock size={16} className="mr-1" /> {apt.type}</div>
                                        <div className="flex items-center"><MapPin size={16} className="mr-1" /> Exam Room 4</div>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide ${
                                        apt.status === 'Completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' :
                                        apt.status === 'Arrived' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' :
                                        'bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-slate-400'
                                    }`}>
                                        {apt.status}
                                    </span>
                                    <button className="h-12 w-12 rounded-xl border border-gray-200 dark:border-slate-700 flex items-center justify-center hover:bg-white dark:hover:bg-slate-700 transition-colors">
                                        <User size={20} className="text-gray-400" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-8">
            <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-500/20">
                <h3 className="text-2xl font-bold mb-2">Today's Focus</h3>
                <p className="text-indigo-100 text-lg opacity-80 leading-relaxed">You have 4 critical follow-ups today. Ensure Cardiac reports are reviewed before noon.</p>
                <button className="w-full mt-6 bg-white text-indigo-600 font-bold py-4 rounded-xl hover:bg-indigo-50 transition-colors text-lg">
                    Check Prep List
                </button>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Upcoming Events</h3>
                <div className="space-y-6">
                    <div className="flex space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex flex-col items-center justify-center text-amber-700 dark:text-amber-300">
                            <span className="text-xs font-bold uppercase">Feb</span>
                            <span className="text-lg font-bold">12</span>
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 dark:text-white">Internal Audit</p>
                            <p className="text-sm text-gray-500 dark:text-slate-400">10:00 AM • Board Room</p>
                        </div>
                    </div>
                    <div className="flex space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex flex-col items-center justify-center text-blue-700 dark:text-blue-300">
                            <span className="text-xs font-bold uppercase">Feb</span>
                            <span className="text-lg font-bold">15</span>
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 dark:text-white">Medical Seminar</p>
                            <p className="text-sm text-gray-500 dark:text-slate-400">All Day • Convention Center</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <button className="w-full py-5 border-2 border-dashed border-gray-200 dark:border-slate-800 rounded-3xl text-gray-400 hover:border-indigo-400 hover:text-indigo-500 transition-all font-bold text-lg flex items-center justify-center">
                <Plus size={24} className="mr-2" />
                Add Entry
            </button>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
