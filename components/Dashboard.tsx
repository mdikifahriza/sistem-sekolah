
import React from 'react';
// Added LayoutDashboard and ShieldCheck to the imports below
import { 
  Users, 
  GraduationCap, 
  DollarSign, 
  FileText,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  LayoutDashboard,
  ShieldCheck
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { User } from '../types';

const data = [
  { name: 'Jan', revenue: 4000, students: 2400 },
  { name: 'Feb', revenue: 3000, students: 2210 },
  { name: 'Mar', revenue: 2000, students: 2290 },
  { name: 'Apr', revenue: 2780, students: 2000 },
  { name: 'May', revenue: 1890, students: 2181 },
  { name: 'Jun', revenue: 2390, students: 2500 },
];

const StatCard: React.FC<{ title: string, value: string, icon: any, trend: string, trendUp?: boolean }> = ({ title, value, icon: Icon, trend, trendUp }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
        <Icon size={24} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
        {trendUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {trend}
      </div>
    </div>
    <p className="text-gray-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
  </div>
);

const Dashboard: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-100">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h2>
          <p className="text-indigo-100 max-w-lg">
            The school is currently operating at 94% efficiency. You have 3 pending teacher approvals and a board meeting at 2 PM.
          </p>
          <div className="mt-6 flex gap-3">
            <button className="bg-white text-indigo-700 px-6 py-2.5 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
              Manage Admissions
            </button>
            <button className="bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-indigo-400 transition-colors">
              View Reports
            </button>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-12">
          <LayoutDashboard size={200} />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Students" value="1,248" icon={Users} trend="+12.5%" trendUp />
        <StatCard title="Total Revenue" value="$42,390" icon={DollarSign} trend="+8.2%" trendUp />
        <StatCard title="Active Exams" value="14" icon={GraduationCap} trend="-2" />
        <StatCard title="Pending Requests" value="38" icon={FileText} trend="+5.4%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-gray-800 text-lg">Financial Overview</h3>
            <select className="text-sm bg-gray-50 border-gray-200 rounded-lg px-3 py-1.5 outline-none font-medium">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 text-lg mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[
              { id: 1, user: 'John Doe', action: 'completed Mid-term Exam', time: '10 mins ago', icon: Clock },
              { id: 2, user: 'Finance Dept', action: 'generated SPP Invoices', time: '1 hour ago', icon: DollarSign },
              { id: 3, user: 'Mary Jane', action: 'posted new Assignment', time: '3 hours ago', icon: FileText },
              { id: 4, user: 'Sys Admin', action: 'updated System Policy', time: '5 hours ago', icon: ShieldCheck },
            ].map((activity) => (
              <div key={activity.id} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <activity.icon size={18} />
                </div>
                <div>
                  <p className="text-sm">
                    <span className="font-bold text-gray-900">{activity.user}</span>
                    <span className="text-gray-500"> {activity.action}</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2.5 text-indigo-600 font-semibold border border-indigo-100 rounded-xl hover:bg-indigo-50 transition-colors">
            View All Logs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
