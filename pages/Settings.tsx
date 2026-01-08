
import React from 'react';
import { Moon, Sun, Shield, Bell, User, Laptop, Globe, Save } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface SettingsPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ isDarkMode, toggleTheme }) => {
  const handleSave = () => {
    toast.success('Settings updated successfully');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Settings</h1>
        <p className="text-lg text-gray-500 dark:text-slate-400 mt-2">Manage your workspace preferences and security.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-2">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Appearance</h3>
            <p className="text-gray-500 dark:text-slate-400">Customize how DocFlow looks for you.</p>
        </div>
        <div className="md:col-span-2 bg-white dark:bg-slate-900 p-10 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm space-y-8">
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <p className="text-xl font-bold text-gray-900 dark:text-white">Dark Mode</p>
                    <p className="text-gray-500 dark:text-slate-400">Switch between light and dark themes.</p>
                </div>
                <button 
                    onClick={toggleTheme}
                    className={`relative inline-flex h-10 w-20 items-center rounded-full transition-colors focus:outline-none ring-2 ring-offset-2 ring-transparent ${isDarkMode ? 'bg-indigo-600 ring-indigo-500 ring-offset-slate-900' : 'bg-gray-200 ring-gray-200 ring-offset-white'}`}
                >
                    <span className="sr-only">Toggle dark mode</span>
                    <span
                        className={`${
                            isDarkMode ? 'translate-x-11' : 'translate-x-1'
                        } inline-block h-8 w-8 transform rounded-full bg-white shadow-lg transition-transform duration-300 flex items-center justify-center`}
                    >
                        {isDarkMode ? <Moon size={16} className="text-indigo-600" /> : <Sun size={16} className="text-amber-500" />}
                    </span>
                </button>
            </div>

            <div className="flex items-center justify-between opacity-50 cursor-not-allowed">
                <div className="space-y-1">
                    <p className="text-xl font-bold text-gray-900 dark:text-white">High Contrast</p>
                    <p className="text-gray-500 dark:text-slate-400">Increase visual clarity for accessible use.</p>
                </div>
                <div className="h-10 w-20 bg-gray-100 dark:bg-slate-800 rounded-full"></div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-2">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Profile</h3>
            <p className="text-gray-500 dark:text-slate-400">Update your clinical profile details.</p>
        </div>
        <div className="md:col-span-2 bg-white dark:bg-slate-900 p-10 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm space-y-8">
            <div className="flex items-center space-x-8 pb-8 border-b border-gray-100 dark:border-slate-800">
                <div className="h-24 w-24 rounded-3xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-300 text-3xl font-bold">
                    SM
                </div>
                <div className="space-y-2">
                    <button className="px-6 py-2 bg-gray-900 dark:bg-white dark:text-gray-900 text-white font-bold rounded-xl text-sm hover:opacity-90 transition-opacity">
                        Change Photo
                    </button>
                    <p className="text-sm text-gray-400">JPG, PNG or GIF. Max size 2MB.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-slate-300 uppercase tracking-wider">Full Name</label>
                    <input type="text" defaultValue="Sarah Miller" className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none dark:text-white text-lg font-medium" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-slate-300 uppercase tracking-wider">Title</label>
                    <input type="text" defaultValue="Head of Cardiology" className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none dark:text-white text-lg font-medium" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-slate-300 uppercase tracking-wider">License ID</label>
                    <input type="text" defaultValue="MD-99022-CA" className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none dark:text-white text-lg font-medium" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-slate-300 uppercase tracking-wider">Contact</label>
                    <input type="text" defaultValue="+1 (555) 001-2233" className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none dark:text-white text-lg font-medium" />
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-2">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Quick Access</h3>
            <p className="text-gray-500 dark:text-slate-400">Section summary of app features.</p>
        </div>
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
                { label: 'Security', icon: <Shield className="text-red-500" />, desc: '2FA and password' },
                { label: 'Notifications', icon: <Bell className="text-amber-500" />, desc: 'Alerts and emails' },
                { label: 'Devices', icon: <Laptop className="text-blue-500" />, desc: 'Logged in sessions' },
                { label: 'Integrations', icon: <Globe className="text-green-500" />, desc: 'Lab and EMR sync' }
            ].map((item, i) => (
                <div key={i} className="p-8 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl hover:border-indigo-500 transition-colors cursor-pointer group shadow-sm">
                    <div className="h-14 w-14 bg-gray-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors">
                        {item.icon}
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white">{item.label}</h4>
                    <p className="text-gray-500 dark:text-slate-400 mt-2">{item.desc}</p>
                </div>
            ))}
        </div>
      </div>

      <div className="flex justify-end pt-10 border-t border-gray-100 dark:border-slate-800">
          <button 
            onClick={handleSave}
            className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/20 flex items-center"
          >
            <Save size={24} className="mr-3" />
            Save Changes
          </button>
      </div>
    </div>
  );
};

export default SettingsPage;
