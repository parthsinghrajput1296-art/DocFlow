
import React from 'react';
import KPICard from '../components/KPICard';
import { Calendar, Users, AlertCircle, Clock, Plus, ArrowRight } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
// Fix: Import STATUS_COLORS along with MOCK_PATIENTS
import { MOCK_PATIENTS, STATUS_COLORS } from '../constants';

const weeklyData = [
  { name: 'Mon', visits: 12, new: 4 },
  { name: 'Tue', visits: 18, new: 6 },
  { name: 'Wed', visits: 15, new: 3 },
  { name: 'Thu', visits: 22, new: 8 },
  { name: 'Fri', visits: 14, new: 5 },
  { name: 'Sat', visits: 8, new: 2 },
  { name: 'Sun', visits: 0, new: 0 },
];

const DashboardOverview: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Clinical Overview</h1>
          <p className="text-lg text-gray-500 dark:text-slate-400 mt-2">Managing 18 appointments for today, Feb 10th.</p>
        </div>
        <button className="inline-flex items-center px-6 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20 font-bold text-lg">
          <Plus size={20} className="mr-2" />
          New Consultation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <KPICard 
          label="Total Patients" 
          value="412" 
          icon={<Users size={28} />} 
          trend={{ value: '12%', isUp: true }}
        />
        <KPICard 
          label="Appointments Today" 
          value="18" 
          icon={<Calendar size={28} />} 
        />
        <KPICard 
          label="Pending Follow-ups" 
          value="7" 
          variant="warning"
          icon={<Clock size={28} />} 
        />
        <KPICard 
          label="Urgent Alerts" 
          value="4" 
          variant="danger"
          icon={<AlertCircle size={28} />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-10 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Patient Volume Trends</h3>
            <div className="flex space-x-2">
                <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-bold">Week</span>
                <span className="px-3 py-1 text-gray-400 text-sm font-bold cursor-pointer hover:text-indigo-500 transition-colors">Month</span>
            </div>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 14, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 14, fill: '#94a3b8'}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc', opacity: 0.4}}
                  contentStyle={{
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    color: '#fff'
                  }}
                />
                <Bar dataKey="visits" fill="#4f46e5" radius={[8, 8, 0, 0]} barSize={48} />
                <Bar dataKey="new" fill="#818cf8" radius={[8, 8, 0, 0]} barSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-10 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm flex flex-col">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Immediate Actions</h3>
          <div className="flex-1 space-y-6">
            {MOCK_PATIENTS.filter(p => p.status === 'Critical').map(patient => (
              <div key={patient.id} className="flex items-start space-x-5 p-5 rounded-2xl bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 group hover:shadow-md transition-all cursor-pointer">
                <div className="h-14 w-14 rounded-2xl bg-red-100 dark:bg-red-900/40 flex items-center justify-center text-red-600 dark:text-red-300">
                  <AlertCircle size={28} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xl font-bold text-gray-900 dark:text-white truncate">{patient.name}</p>
                  <p className="text-base text-red-600 dark:text-red-400 font-medium mt-1">Review Cardiac Report</p>
                  <p className="text-sm text-gray-500 dark:text-slate-400 mt-2">ID: {patient.id}</p>
                </div>
                <div className="self-center">
                    <ArrowRight size={20} className="text-red-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 text-lg text-indigo-600 dark:text-indigo-400 font-bold hover:text-indigo-800 flex items-center group transition-colors">
            View priority queue <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-10 py-8 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Consultations</h3>
          <button className="text-lg text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 font-bold">Manage Records</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-slate-800/50 text-gray-400 dark:text-slate-500 text-sm font-bold uppercase tracking-wider">
                <th className="px-10 py-5">Patient Details</th>
                <th className="px-10 py-5">Visit Date</th>
                <th className="px-10 py-5">Diagnosis</th>
                <th className="px-10 py-5">Status</th>
                <th className="px-10 py-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              {MOCK_PATIENTS.slice(0, 4).map(patient => (
                <tr key={patient.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                  <td className="px-10 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="h-12 w-12 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center font-bold text-gray-500 dark:text-slate-400">
                        {patient.name.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xl font-bold text-gray-900 dark:text-white">{patient.name}</span>
                        <span className="text-sm text-gray-400">{patient.id} • {patient.age}y</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-lg text-gray-500 dark:text-slate-400">{patient.lastVisit}</td>
                  <td className="px-10 py-6 text-lg text-gray-600 dark:text-slate-300 font-medium">{patient.visits[0]?.diagnosis || 'Consultation'}</td>
                  <td className="px-10 py-6">
                    <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide ${STATUS_COLORS[patient.status]}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <button className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 font-bold text-lg">Record View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
