
import React from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, Book, GraduationCap } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

const schedule = [
  { time: '08:00 - 09:30', subject: 'Mathematics', class: 'Grade 10-A', room: 'Lab 101', teacher: 'Mrs. Davis' },
  { time: '09:45 - 11:15', subject: 'Physics', class: 'Grade 12-C', room: 'Hall B', teacher: 'Dr. Newton' },
  { time: '11:30 - 13:00', subject: 'English', class: 'Grade 11-B', room: 'Room 204', teacher: 'Mr. Shakespeare' },
];

const AcademicManagement: React.FC = () => {
  const { showToast } = useToast();

  const handleAddSlot = () => {
    showToast('Failed to add schedule slot. The selected classroom is already occupied during this time.', 'error');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900">Class Schedule</h2>
          <div className="flex gap-2">
            <button 
              onClick={() => showToast('Switched to today\'s schedule view.', 'info')}
              className="bg-white border border-gray-200 p-2 rounded-lg text-gray-600 hover:bg-gray-50"
            >
              Today
            </button>
            <button 
              onClick={handleAddSlot}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm"
            >
              Add Slot
            </button>
          </div>
        </div>
        
        <div className="space-y-4">
          {schedule.map((item, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center gap-6 group hover:border-indigo-200 transition-all shadow-sm">
              <div className="w-24 shrink-0">
                <p className="text-sm font-bold text-gray-900">{item.time.split(' - ')[0]}</p>
                <p className="text-xs text-gray-400 font-medium">{item.time.split(' - ')[1]}</p>
              </div>
              <div className="w-1.5 h-12 bg-indigo-500 rounded-full group-hover:scale-y-110 transition-transform"></div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 text-lg">{item.subject}</h4>
                <div className="flex gap-4 mt-1">
                  <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                    <MapPin size={14} className="text-indigo-400" /> {item.room}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                    <Book size={14} className="text-purple-400" /> {item.class}
                  </span>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-3">
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.teacher}`} 
                  className="w-8 h-8 rounded-full border border-gray-100" 
                  alt="" 
                />
                <p className="text-sm font-semibold text-gray-700">{item.teacher}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <CalendarIcon className="text-indigo-600" /> Academic Tasks
        </h3>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <p className="font-bold text-gray-900">Grading Deadline</p>
              <p className="text-sm text-gray-500 mt-0.5">Finalize Q3 marks by tomorrow midnight.</p>
              <div className="mt-3 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-red-500 h-full w-[85%]"></div>
              </div>
              <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-tighter">85% Complete</p>
            </div>
          </div>

          <div className="flex items-start gap-4 pt-4 border-t border-gray-50">
            <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
              <GraduationCap size={20} />
            </div>
            <div>
              <p className="font-bold text-gray-900">CBT Setup</p>
              <p className="text-sm text-gray-500 mt-0.5">Math semester exam question bank status.</p>
              <div className="mt-3 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full w-[40%]"></div>
              </div>
              <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-tighter">40% Reviewing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademicManagement;
