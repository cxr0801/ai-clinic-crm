import React from 'react';
import { Calendar, FileText, AlertTriangle, DollarSign, Search, Edit2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { PIE_DATA, RECENT_PATIENTS } from '../constants';

const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between hover:shadow-md transition-shadow">
    <div>
      <div className="flex items-center gap-2 mb-2">
        <div className={`p-1.5 rounded-lg ${color.bg}`}>
          <Icon size={18} className={color.text} />
        </div>
        <span className="font-bold text-gray-700">{title}</span>
      </div>
      <div className="text-3xl font-extrabold text-gray-900 mt-2">{value}</div>
      <div className="text-sm text-gray-500 mt-1">{sub}</div>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="今日預約" 
          value="32" 
          sub="預約中" 
          icon={Calendar} 
          color={{ bg: 'bg-indigo-100', text: 'text-indigo-600' }} 
        />
        <StatCard 
          title="待處理報告" 
          value="5" 
          sub="需審核" 
          icon={FileText} 
          color={{ bg: 'bg-orange-100', text: 'text-orange-600' }} 
        />
        <StatCard 
          title="藥品警示" 
          value="3" 
          sub="低庫存" 
          icon={AlertTriangle} 
          color={{ bg: 'bg-red-100', text: 'text-red-600' }} 
        />
        <StatCard 
          title="今日營收" 
          value="$12,500" 
          sub="收入" 
          icon={DollarSign} 
          color={{ bg: 'bg-emerald-100', text: 'text-emerald-600' }} 
        />
      </div>

      {/* Middle Section: Timeline & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline Schedule */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-6">今日預約時段</h2>
          <div className="space-y-4">
            {[
              { time: "9:00 AM", name: "王大明 - 初診", color: "border-l-4 border-indigo-500 bg-indigo-50" },
              { time: "10:30 AM", name: "李小紅 - 複診", color: "border-l-4 border-purple-500 bg-purple-50" },
              { time: "11:00 AM", name: "李小紅 - 複診", color: "border-l-4 border-gray-300 bg-gray-50" },
              { time: "12:00 AM", name: "王大明 - 初診", color: "border-l-4 border-indigo-200 bg-indigo-50" },
              { time: "13:30 AM", name: "李小紅 - 複診", color: "border-l-4 border-purple-100 bg-purple-50" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <span className="w-20 text-sm font-semibold text-gray-500 text-right">{item.time}</span>
                <div className={`flex-1 p-3 rounded-lg ${item.color}`}>
                  <span className="font-medium text-gray-700">{item.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">熱門診斷分佈</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PIE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend layout="vertical" verticalAlign="middle" align="right" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Patients Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-6">近期患者列表</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="pb-4 font-semibold">姓名</th>
                <th className="pb-4 font-semibold">就診原因</th>
                <th className="pb-4 font-semibold">狀態</th>
                <th className="pb-4 font-semibold text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {RECENT_PATIENTS.map((patient, idx) => (
                <tr key={idx} className="group hover:bg-gray-50 transition-colors">
                  <td className="py-4 font-medium text-gray-800">{patient.name}</td>
                  <td className="py-4 text-gray-600">{patient.reason}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${patient.statusColor}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="px-3 py-1.5 text-xs bg-white border border-gray-200 rounded-md hover:bg-gray-100 text-gray-600">查看</button>
                      <button className="px-3 py-1.5 text-xs bg-indigo-50 border border-indigo-100 rounded-md hover:bg-indigo-100 text-indigo-600 font-medium">編輯</button>
                    </div>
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