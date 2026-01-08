
import React from 'react';
import { Patient } from './types';
import { 
  Users, 
  Calendar, 
  AlertCircle, 
  LayoutDashboard, 
  Settings
} from 'lucide-react';

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'P-1042',
    name: 'Rahul Mehta',
    age: 42,
    gender: 'Male',
    contact: '9822100445',
    status: 'Ongoing',
    firstVisit: '2025-01-12',
    lastVisit: '2025-01-26',
    nextFollowUp: '2025-02-10',
    visits: [
      { id: 'V-201', date: '2025-01-12', complaint: 'Back pain', diagnosis: 'Muscle strain', notes: 'Rest and heat therapy' },
      { id: 'V-244', date: '2025-01-26', complaint: 'Follow-up', diagnosis: 'Improving', notes: 'Reduce meds, start light exercise' }
    ]
  },
  {
    id: 'P-1043',
    name: 'Anita Shah',
    age: 35,
    gender: 'Female',
    contact: '9934421102',
    status: 'New',
    firstVisit: '2025-01-30',
    lastVisit: '2025-01-30',
    nextFollowUp: '2025-02-15',
    visits: [
      { id: 'V-250', date: '2025-01-30', complaint: 'Mild fever', diagnosis: 'Viral infection', notes: 'Paracetamol 500mg' }
    ]
  },
  {
    id: 'P-1044',
    name: 'Vikram Singh',
    age: 58,
    gender: 'Male',
    contact: '9744223311',
    status: 'Critical',
    firstVisit: '2025-01-05',
    lastVisit: '2025-02-01',
    nextFollowUp: '2025-02-03',
    visits: [
      { id: 'V-190', date: '2025-01-05', complaint: 'Chest pain', diagnosis: 'Hypertension', notes: 'Initial screening' },
      { id: 'V-260', date: '2025-02-01', complaint: 'Shortness of breath', diagnosis: 'Cardiac stress', notes: 'Referred to cardiologist' }
    ]
  },
  {
    id: 'P-1045',
    name: 'Sonia Gandhi',
    age: 29,
    gender: 'Female',
    contact: '9122334455',
    status: 'Recovered',
    firstVisit: '2024-12-10',
    lastVisit: '2025-01-15',
    visits: [
      { id: 'V-150', date: '2024-12-10', complaint: 'Fracture', diagnosis: 'Colles fracture', notes: 'Cast applied' },
      { id: 'V-220', date: '2025-01-15', complaint: 'Final check', diagnosis: 'Healing complete', notes: 'Physiotherapy advised' }
    ]
  },
  {
    id: 'P-1046',
    name: 'David Miller',
    age: 45,
    gender: 'Male',
    contact: '9877665544',
    status: 'New',
    firstVisit: '2025-02-01',
    lastVisit: '2025-02-01',
    visits: [{ id: 'V-301', date: '2025-02-01', complaint: 'Knee pain', diagnosis: 'Ligament tear', notes: 'MRI requested' }]
  },
  {
    id: 'P-1047',
    name: 'Priya Verma',
    age: 31,
    gender: 'Female',
    contact: '9811223344',
    status: 'Ongoing',
    firstVisit: '2025-01-10',
    lastVisit: '2025-02-05',
    visits: [{ id: 'V-302', date: '2025-02-05', complaint: 'Follow up', diagnosis: 'Thyroid', notes: 'Adjusting TSH meds' }]
  }
];

export const MOCK_APPOINTMENTS = [
  { time: '09:00 AM', patient: 'Rahul Mehta', type: 'Follow-up', status: 'Completed' },
  { time: '10:30 AM', patient: 'David Miller', type: 'New Patient', status: 'Arrived' },
  { time: '11:15 AM', patient: 'Sonia Gandhi', type: 'Consultation', status: 'Waiting' },
  { time: '12:00 PM', patient: 'Vikram Singh', type: 'Critical Review', status: 'Scheduled' },
  { time: '02:00 PM', patient: 'Anita Shah', type: 'Review', status: 'Scheduled' },
  { time: '03:30 PM', patient: 'Priya Verma', type: 'General Checkup', status: 'Scheduled' },
];

export const NAV_LINKS = [
  { label: 'Dashboard', icon: <LayoutDashboard size={24} />, path: '/' },
  { label: 'Patients', icon: <Users size={24} />, path: '/patients' },
  { label: 'Calendar', icon: <Calendar size={24} />, path: '/calendar' },
  { label: 'Settings', icon: <Settings size={24} />, path: '/settings' },
];

export const STATUS_COLORS = {
  Ongoing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  New: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
  Recovered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  Critical: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
};
