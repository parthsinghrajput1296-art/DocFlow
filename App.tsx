
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import DashboardOverview from './pages/DashboardOverview';
import PatientList from './pages/PatientList';
import CalendarPage from './pages/Calendar';
import SettingsPage from './pages/Settings';
import { Toaster } from 'react-hot-toast';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains('dark');
  });

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <Router>
      <div className="flex h-screen bg-white dark:bg-slate-950 transition-colors duration-200 overflow-hidden">
        <Sidebar />
        
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <TopBar />
          
          <main className="flex-1 overflow-y-auto scrollbar-hide p-6 md:p-10">
            <div className="max-w-[1600px] mx-auto space-y-10">
              <Routes>
                <Route path="/" element={<DashboardOverview />} />
                <Route path="/patients" element={<PatientList />} />
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/settings" element={<SettingsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} />} />
                <Route path="*" element={<DashboardOverview />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
      <Toaster 
        position="bottom-right"
        toastOptions={{
          className: 'dark:bg-slate-900 dark:text-white dark:border-slate-800 border',
          style: {
            fontSize: '1rem',
            padding: '1rem'
          }
        }}
      />
    </Router>
  );
};

export default App;
