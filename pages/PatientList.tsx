
import React, { useState, useMemo } from 'react';
import { 
  useReactTable, 
  getCoreRowModel, 
  getPaginationRowModel, 
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  createColumnHelper,
  SortingState
} from '@tanstack/react-table';
import { Search, Filter, Plus, ChevronLeft, ChevronRight, MoreHorizontal, FileText } from 'lucide-react';
import { MOCK_PATIENTS, STATUS_COLORS } from '../constants';
import { Patient } from '../types';

const columnHelper = createColumnHelper<Patient>();

const PatientList: React.FC = () => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  
  const columns = useMemo(() => [
    columnHelper.accessor('id', {
      header: 'ID',
      cell: info => <span className="font-mono text-gray-400 dark:text-slate-500 font-bold">{info.getValue()}</span>,
    }),
    columnHelper.accessor('name', {
      header: 'Patient Details',
      cell: info => (
        <div className="flex items-center space-x-5 py-2">
          <div className="h-12 w-12 rounded-2xl bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-500 dark:text-slate-400 font-black text-xl">
            {info.getValue().charAt(0)}
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-gray-900 dark:text-white">{info.getValue()}</span>
            <span className="text-base text-gray-400 dark:text-slate-500">{info.row.original.contact}</span>
          </div>
        </div>
      ),
    }),
    columnHelper.accessor('age', {
      header: 'Age/Sex',
      cell: info => <span className="text-lg text-gray-600 dark:text-slate-300 font-medium">{info.getValue()} / {info.row.original.gender.charAt(0)}</span>,
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: info => (
        <span className={`px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-widest ${STATUS_COLORS[info.getValue()] || 'bg-gray-100'}`}>
          {info.getValue()}
        </span>
      ),
    }),
    columnHelper.accessor('lastVisit', {
      header: 'Last Interaction',
      cell: info => <span className="text-lg text-gray-500 dark:text-slate-400">{info.getValue()}</span>,
    }),
    columnHelper.display({
      id: 'actions',
      cell: () => (
        <div className="flex justify-end space-x-3">
          <button className="h-12 w-12 flex items-center justify-center hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl transition-colors">
            <FileText size={24} />
          </button>
          <button className="h-12 w-12 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 rounded-xl transition-colors">
            <MoreHorizontal size={24} />
          </button>
        </div>
      ),
    }),
  ], []);

  const table = useReactTable({
    data: MOCK_PATIENTS,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Patient Directory</h1>
          <p className="text-lg text-gray-500 dark:text-slate-400 mt-2">Active database of {MOCK_PATIENTS.length} clinical records</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="px-8 py-4 border border-gray-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 text-lg font-bold text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-800 flex items-center transition-all shadow-sm">
            <Filter size={20} className="mr-3" />
            Advanced Filter
          </button>
          <button className="px-8 py-4 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-500/20 text-lg font-bold flex items-center transition-all">
            <Plus size={20} className="mr-3" />
            Add Patient
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-gray-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
        <div className="px-10 py-8 border-b border-gray-100 dark:border-slate-800 flex items-center">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400" />
            <input
              type="text"
              value={globalFilter ?? ''}
              onChange={e => setGlobalFilter(e.target.value)}
              placeholder="Search database..."
              className="w-full pl-14 pr-6 py-4 text-xl border-gray-100 dark:border-slate-800 rounded-2xl bg-gray-50 dark:bg-slate-800/50 focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id} className="bg-gray-50 dark:bg-slate-800/30">
                  {headerGroup.headers.map(header => (
                    <th 
                      key={header.id} 
                      className="px-10 py-5 text-sm font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest cursor-pointer hover:text-indigo-600 transition-colors"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        <span className="ml-2">
                          {{
                            asc: ' ▴',
                            desc: ' ▾',
                          }[header.column.getIsSorted() as string] ?? null}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              {table.getRowModel().rows.map(row => (
                <tr key={row.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-10 py-6 whitespace-nowrap">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-10 py-8 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-lg text-gray-500 dark:text-slate-400">
            Showing <span className="font-bold text-gray-900 dark:text-white">1</span> to <span className="font-bold text-gray-900 dark:text-white">{MOCK_PATIENTS.length}</span> of <span className="font-bold text-gray-900 dark:text-white">{MOCK_PATIENTS.length}</span> patient records
          </span>
          <div className="flex items-center space-x-3">
            <button className="p-4 border border-gray-200 dark:border-slate-800 rounded-2xl hover:bg-gray-50 dark:hover:bg-slate-800 disabled:opacity-30 transition-all" disabled>
              <ChevronLeft size={24} />
            </button>
            <button className="p-4 border border-gray-200 dark:border-slate-800 rounded-2xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-all">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientList;
