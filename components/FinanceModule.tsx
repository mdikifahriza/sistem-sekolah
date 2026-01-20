
import React from 'react';
import { CreditCard, ArrowUpRight, ArrowDownRight, Download, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useToast } from '../contexts/ToastContext';

const data = [
  { month: 'Jul', collected: 45000, pending: 12000 },
  { month: 'Aug', collected: 52000, pending: 10000 },
  { month: 'Sep', collected: 48000, pending: 15000 },
  { month: 'Oct', collected: 61000, pending: 8000 },
  { month: 'Nov', collected: 55000, pending: 9500 },
  { month: 'Dec', collected: 67000, pending: 5000 },
];

const FinanceModule: React.FC = () => {
  const { showToast } = useToast();

  const handleDownloadReport = () => {
    showToast('Financial report generation started. You will be notified once it is ready for download.', 'info');
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium">Total Fees Collected</p>
          <div className="flex items-end gap-3 mt-1">
            <h3 className="text-3xl font-bold text-gray-900">$345,670</h3>
            <span className="text-green-600 text-sm font-bold flex items-center gap-0.5 mb-1.5">
              <ArrowUpRight size={14} /> +12%
            </span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium">Outstanding Balance</p>
          <div className="flex items-end gap-3 mt-1">
            <h3 className="text-3xl font-bold text-gray-900">$59,400</h3>
            <span className="text-red-600 text-sm font-bold flex items-center gap-0.5 mb-1.5">
              <ArrowDownRight size={14} /> -3%
            </span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 bg-indigo-600 text-white border-none shadow-indigo-100">
          <p className="text-indigo-100 text-sm font-medium">Scholarship Fund</p>
          <div className="flex items-end gap-3 mt-1">
            <h3 className="text-3xl font-bold">$12,000</h3>
          </div>
          <button 
            onClick={() => showToast('Scholarship management is restricted to Super Admin role.', 'warning')}
            className="mt-4 text-xs font-bold text-white/80 hover:text-white uppercase tracking-widest"
          >
            Manage Allocations &rarr;
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6">Revenue Collection Status</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip />
                <Bar dataKey="collected" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" fill="#e0e7ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800">Recent Transactions</h3>
            <button className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-indigo-600">
              <Filter size={18} />
            </button>
          </div>
          <div className="space-y-4">
            {[
              { id: 'TX-101', student: 'Alice Brown', amount: '$450', type: 'SPP', status: 'Success' },
              { id: 'TX-102', student: 'Mark Wilson', amount: '$1,200', type: 'Tuition', status: 'Success' },
              { id: 'TX-103', student: 'Sarah Connor', amount: '$85', type: 'Library', status: 'Pending' },
              { id: 'TX-104', student: 'Kevin Hart', amount: '$300', type: 'Exam Fee', status: 'Success' },
            ].map((tx) => (
              <div 
                key={tx.id} 
                onClick={() => showToast(`Transaction ${tx.id} details: ${tx.type} for ${tx.student}`, 'info')}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.status === 'Success' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
                  }`}>
                    <CreditCard size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{tx.student}</p>
                    <p className="text-xs text-gray-500">{tx.type} • {tx.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900 text-sm">{tx.amount}</p>
                  <p className={`text-[10px] font-bold uppercase tracking-wider ${
                    tx.status === 'Success' ? 'text-green-500' : 'text-orange-500'
                  }`}>{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={handleDownloadReport}
            className="w-full mt-6 py-3 bg-gray-50 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
          >
            <Download size={18} />
            Download Monthly Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinanceModule;
