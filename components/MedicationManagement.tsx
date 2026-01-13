import React from 'react';
import { Pill, AlertTriangle, Package, Plus, Search, Filter, MoreHorizontal } from 'lucide-react';
import { MOCK_MEDICINES } from '../constants';

const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
    <div>
      <div className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">{title}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-400 mt-1">{sub}</div>
    </div>
    <div className={`p-3 rounded-xl ${color}`}>
      <Icon size={24} className="text-white" />
    </div>
  </div>
);

export const MedicationManagement: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="總藥品項目" 
          value={MOCK_MEDICINES.length.toString()} 
          sub="庫存正常" 
          icon={Package} 
          color="bg-indigo-500" 
        />
        <StatCard 
          title="低庫存警示" 
          value={MOCK_MEDICINES.filter(m => m.status === 'low').length.toString()} 
          sub="需盡快補貨" 
          icon={AlertTriangle} 
          color="bg-orange-500" 
        />
        <StatCard 
          title="已過期藥品" 
          value={MOCK_MEDICINES.filter(m => m.status === 'expired').length.toString()} 
          sub="需銷毀處理" 
          icon={Pill} 
          color="bg-red-500" 
        />
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col">
        {/* Toolbar */}
        <div className="p-5 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-gray-800">藥品庫存列表</h2>
            <span className="px-2 py-0.5 rounded-full bg-gray-100 text-xs text-gray-500 font-medium">{MOCK_MEDICINES.length}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <input 
                type="text" 
                placeholder="搜尋藥品名稱或代碼..." 
                className="pl-9 pr-4 py-2 rounded-lg bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            </div>
            
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
              <Filter size={16} />
              篩選
            </button>

            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-md shadow-indigo-200 transition">
              <Plus size={16} />
              新增藥品
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4">藥品名稱</th>
                <th className="px-6 py-4">分類</th>
                <th className="px-6 py-4">庫存數量</th>
                <th className="px-6 py-4">單價</th>
                <th className="px-6 py-4">有效期限</th>
                <th className="px-6 py-4">狀態</th>
                <th className="px-6 py-4 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {MOCK_MEDICINES.map((medicine) => (
                <tr key={medicine.id} className="group hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900">{medicine.name}</span>
                      <span className="text-xs text-gray-400">{medicine.enName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {medicine.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`font-mono font-medium ${medicine.stock < 50 ? 'text-orange-600' : 'text-gray-700'}`}>
                        {medicine.stock}
                      </span>
                      <span className="text-xs text-gray-400">{medicine.unit}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-mono">
                    ${medicine.price}
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">
                    {medicine.expiryDate}
                  </td>
                  <td className="px-6 py-4">
                    {medicine.status === 'normal' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                        正常
                      </span>
                    )}
                    {medicine.status === 'low' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                        低庫存
                      </span>
                    )}
                    {medicine.status === 'expired' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                        已過期
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-indigo-600 transition-colors p-1 rounded-md hover:bg-indigo-50">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>顯示 1 至 {MOCK_MEDICINES.length} 筆，共 {MOCK_MEDICINES.length} 筆</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50">上一頁</button>
            <button className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50">下一頁</button>
          </div>
        </div>
      </div>
    </div>
  );
};