
import React from 'react';
import { Search, Plus, MoreVertical, Mail, UserPlus } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

const users = [
  { id: '1', name: 'Dr. Robert Fox', email: 'robert@edu.com', role: 'Headmaster', status: 'Active' },
  { id: '2', name: 'Jane Cooper', email: 'jane@edu.com', role: 'Teacher', status: 'Active' },
  { id: '3', name: 'Cody Fisher', email: 'cody@edu.com', role: 'Student', status: 'Inactive' },
  { id: '4', name: 'Esther Howard', email: 'esther@edu.com', role: 'Finance', status: 'Active' },
  { id: '5', name: 'Jenny Wilson', email: 'jenny@edu.com', role: 'Teacher', status: 'Active' },
];

const SchoolAdmin: React.FC = () => {
  const { showToast } = useToast();

  const handleAddUser = () => {
    // Simulate user creation
    showToast('New user account has been successfully created and invitation email sent.', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
          <p className="text-gray-500">Manage teachers, students, and staff accounts</p>
        </div>
        <button 
          onClick={handleAddUser}
          className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
        >
          <UserPlus size={18} />
          Add New User
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-50 flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, email or role..." 
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <select className="text-sm bg-gray-50 border-none rounded-xl px-4 py-2.5 outline-none font-medium text-gray-600 cursor-pointer">
            <option>All Roles</option>
            <option>Teachers</option>
            <option>Students</option>
            <option>Staff</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} 
                        className="w-10 h-10 rounded-full bg-gray-100" 
                        alt="" 
                      />
                      <div>
                        <p className="font-bold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600 font-medium">{user.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => showToast(`Action menu for ${user.name} is disabled in demo.`, 'warning')}
                      className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                    >
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-50 flex items-center justify-between text-sm text-gray-500">
          <p>Showing 5 of 1,450 users</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">Previous</button>
            <button className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg hover:bg-100 text-gray-900 font-medium">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolAdmin;
