import React, { useState } from 'react';
import { MOCK_PATIENT, MOCK_RECORDS } from '../constants';
import { Phone, Mail, FileText, Pill, Receipt, Upload, Edit, Printer } from 'lucide-react';

export const PatientRecord: React.FC = () => {
  const [activeTab, setActiveTab] = useState('records');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Patient Header Card */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        
        <h2 className="text-xl font-bold text-gray-800 mb-6">耳鼻喉科病患病歷詳情</h2>
        
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img 
            src={MOCK_PATIENT.avatar} 
            alt={MOCK_PATIENT.name} 
            className="w-32 h-32 rounded-2xl object-cover shadow-md border-4 border-white ring-1 ring-gray-100"
          />
          
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">
                姓名: {MOCK_PATIENT.name} <span className="text-lg text-gray-500 font-normal">({MOCK_PATIENT.enName})</span>
              </h3>
              <p className="text-sm text-gray-500 font-mono mb-4">ID: {MOCK_PATIENT.id}</p>
              
              <div className="space-y-2 text-gray-700">
                <div className="flex items-center gap-2">
                  <span className="w-20 text-gray-400">出生日期:</span>
                  <span className="font-medium">{MOCK_PATIENT.dob}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-gray-400">性別:</span>
                  <span className="font-medium">{MOCK_PATIENT.gender}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-gray-700">
                <Phone size={18} className="text-indigo-500" />
                <span className="text-gray-400 w-16">聯繫電話:</span>
                <span className="font-medium">{MOCK_PATIENT.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Mail size={18} className="text-indigo-500" />
                <span className="text-gray-400 w-16">電子郵件:</span>
                <span className="font-medium">{MOCK_PATIENT.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Content Area (Tabs & Records) */}
        <div className="flex-1 space-y-6">
          {/* Tabs */}
          <div className="flex border-b border-gray-200 gap-6">
            {[
              { id: 'records', label: '病歷紀錄', icon: FileText },
              { id: 'prescription', label: '處方箋', icon: Pill },
              { id: 'bills', label: '費用清單', icon: Receipt },
              { id: 'reports', label: '檢查報告', icon: Printer },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-3 px-1 border-b-2 transition-colors font-medium ${
                  activeTab === tab.id 
                    ? 'border-indigo-600 text-indigo-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Record List */}
          <div className="space-y-6">
            <h3 className="font-bold text-lg text-gray-800">病歷紀錄</h3>
            
            {MOCK_RECORDS.map((record, index) => (
              <div key={record.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 group hover:border-indigo-200 transition-all">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Date Column */}
                  <div className="w-32 shrink-0 pt-1">
                    <div className="text-lg font-bold text-gray-900">{record.date}</div>
                    <div className="text-sm text-gray-400 mt-1">{record.id}</div>
                  </div>
                  
                  {/* Content Column */}
                  <div className="flex-1 space-y-4 border-l-2 border-gray-100 pl-6 group-hover:border-indigo-100 transition-colors">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">就診原因</div>
                        <div className="font-bold text-gray-800">{record.diagnosis}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">主治醫生</div>
                        <div className="font-medium text-indigo-600">{record.doctor}</div>
                      </div>
                    </div>

                    <div>
                       <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">診斷結果</div>
                       <div className="text-gray-700 bg-gray-50 p-3 rounded-lg text-sm leading-relaxed border border-gray-100">
                         {record.symptoms}
                       </div>
                    </div>

                    <div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">醫生筆記</div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {record.notes}
                      </p>
                    </div>

                    <div>
                       <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">治療計畫</div>
                       <p className="text-gray-600 text-sm font-medium">
                         {record.plan}
                       </p>
                    </div>

                    <div className="pt-2 flex gap-3">
                       <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-4 py-2 rounded-lg shadow-sm transition">查看詳情</button>
                       <button className="bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs px-4 py-2 rounded-lg transition flex items-center gap-1">
                         <Edit size={12} /> 編輯
                       </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Action Sidebar */}
        <div className="w-full lg:w-64 space-y-4">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h4 className="font-bold text-gray-800 mb-4">快速操作</h4>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 rounded-lg shadow-md shadow-indigo-200 hover:opacity-90 transition font-medium text-sm">
                <Edit size={16} /> 編輯病歷
              </button>
              <button className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 py-2.5 rounded-lg hover:bg-gray-50 transition font-medium text-sm">
                <Pill size={16} /> 開立處方
              </button>
              <button className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 py-2.5 rounded-lg hover:bg-gray-50 transition font-medium text-sm">
                <Upload size={16} /> 上傳報告
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};