import React from 'react';
import { ChevronLeft, ChevronRight, PlusSquare, Clock } from 'lucide-react';
import { TODAY_APPOINTMENTS, WEEKLY_SCHEDULE } from '../constants';

export const Reservation: React.FC = () => {
  const days = ['星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日'];
  const dates = ['26', '27', '28', '29', '30', '31', '1'];
  const hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8 AM to 6 PM

  const getEventStyle = (type: string) => {
    switch (type) {
      case '初診': return 'bg-sky-500 text-white border-sky-600';
      case '複診': return 'bg-emerald-500 text-white border-emerald-600';
      case '手術諮詢': return 'bg-orange-500 text-white border-orange-600';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)] animate-fade-in">
      {/* Left: Calendar Grid */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        {/* Calendar Header */}
        <div className="p-4 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-lg border border-gray-200">
              <button className="p-1 hover:bg-white rounded-md shadow-sm transition"><ChevronLeft size={18} /></button>
              <button className="p-1 hover:bg-white rounded-md shadow-sm transition"><ChevronRight size={18} /></button>
            </div>
            <span className="text-xl font-bold text-gray-800">2025</span>
          </div>
          <div className="flex bg-gray-100 p-1 rounded-lg text-sm font-medium text-gray-500">
            <button className="px-3 py-1 hover:bg-white hover:text-indigo-600 hover:shadow-sm rounded-md transition">月</button>
            <button className="px-3 py-1 hover:bg-white hover:text-indigo-600 hover:shadow-sm rounded-md transition">週</button>
            <button className="px-3 py-1 bg-white text-indigo-600 shadow-sm rounded-md">日</button>
          </div>
        </div>

        {/* Calendar Body */}
        <div className="flex-1 overflow-auto relative">
          <div className="min-w-[800px]">
            {/* Header Row */}
            <div className="grid grid-cols-[80px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b border-gray-200 bg-gray-50 sticky top-0 z-10">
              <div className="p-3 text-center text-sm font-semibold text-gray-500 border-r border-gray-200 bg-white">
                <span className="block mt-2">Today</span>
              </div>
              {days.map((day, i) => (
                <div key={day} className="p-3 text-center border-r border-gray-200 last:border-r-0">
                  <div className="text-sm font-semibold text-gray-600">{day}</div>
                  <div className="text-2xl font-bold text-gray-800 mt-1">{dates[i]}</div>
                </div>
              ))}
            </div>

            {/* Time Grid */}
            <div className="relative">
              {hours.map((hour) => (
                <div key={hour} className="grid grid-cols-[80px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] h-24 border-b border-gray-100">
                  <div className="p-2 text-xs font-semibold text-gray-500 text-center border-r border-gray-100 relative -top-3">
                    {hour}:00 {hour < 12 ? 'AM' : 'PM'}
                  </div>
                  {[0, 1, 2, 3, 4, 5, 6].map((col) => (
                    <div key={col} className="border-r border-gray-100 last:border-r-0 relative group hover:bg-gray-50/50 transition-colors">
                      {/* Plus icon on hover for new appointment */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <PlusSquare className="text-indigo-200" />
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              {/* Events Overlay */}
              {WEEKLY_SCHEDULE.map((event, index) => {
                // Calculation:
                // Grid structure: 80px fixed column + 7 flexible columns.
                // Left offset = 80px + (Column Width * Day Index)
                // Width = Column Width - Margins
                
                return (
                  <div
                    key={index}
                    className={`absolute rounded-lg p-2 border-l-4 text-xs shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden ${getEventStyle(event.type)}`}
                    style={{
                      top: `${(event.start - 8) * 96}px`, // 96px is row height (h-24)
                      left: `calc(80px + ((100% - 80px) / 7 * ${event.day}))`,
                      width: `calc(((100% - 80px) / 7) - 8px)`,
                      height: `${event.duration * 48}px`, // Assuming 30min is 48px roughly in this scale or 1 unit of duration
                      marginLeft: '4px'
                    }}
                  >
                    <div className="font-bold text-sm mb-0.5">{event.title}</div>
                    <div className="opacity-90">{event.subtitle}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Sidebar Panel */}
      <div className="w-full lg:w-80 flex flex-col gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-gray-800">今日待辦預約</h3>
            <button className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition shadow-md shadow-indigo-200">
              <PlusSquare size={14} /> 新增預約
            </button>
          </div>

          <div className="space-y-4 overflow-y-auto flex-1 pr-2 custom-scrollbar">
            {TODAY_APPOINTMENTS.map((apt) => (
              <div key={apt.id} className="bg-white border border-gray-100 rounded-xl p-4 hover:border-indigo-200 transition-colors shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2 text-indigo-600 font-bold">
                    <Clock size={14} />
                    <span>{apt.time}</span>
                  </div>
                  <span className="text-gray-900 font-bold">{apt.patientName}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>日期 {apt.date}</span>
                  <span>{apt.type}</span>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95">
            新增預約
          </button>
        </div>
      </div>
    </div>
  );
};