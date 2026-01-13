import React from 'react';
import { Appointment, MedicalRecord, Patient, Medicine } from './types';

export const CURRENT_USER = {
  name: "王大明 醫師",
  role: "耳鼻喉科 主治醫師",
  avatar: "https://picsum.photos/100/100"
};

export const MOCK_PATIENT: Patient = {
  id: "P-2023102501",
  name: "李小明",
  enName: "Li Xiaoming",
  dob: "1990-05-15",
  gender: "男",
  phone: "+86 136-1234-5678",
  email: "li.xiaoming@email.com",
  avatar: "https://picsum.photos/200/200?random=1"
};

export const MOCK_RECORDS: MedicalRecord[] = [
  {
    id: "REC-001",
    date: "2023-10-25",
    diagnosis: "慢性肥厚性鼻炎",
    symptoms: "鼻中隔彎曲併鼻甲肥大",
    doctor: "王醫生",
    notes: "患者主訴長期鼻塞，藥物治療效果不佳。建議考慮微創雷射手術，今日開立噴鼻劑緩解症狀。",
    plan: "追蹤兩週後決定手術時間"
  },
  {
    id: "REC-002",
    date: "2023-08-12",
    diagnosis: "急性咽喉炎",
    symptoms: "發燒，喉嚨痛",
    doctor: "王醫生",
    notes: "患者報告發燒，咳嗽和喉嚨痛。初步診斷為流感。",
    plan: "開立抗生素及退燒藥，多休息"
  },
  {
    id: "REC-003",
    date: "2023-05-01",
    diagnosis: "過敏性鼻炎",
    symptoms: "打噴嚏，流鼻水",
    doctor: "林醫生",
    notes: "季節性過敏，開立抗組織胺。",
    plan: "持續觀察"
  }
];

export const MOCK_MEDICINES: Medicine[] = [
  {
    id: "MED-001",
    name: "安滅菌",
    enName: "Augmentin",
    category: "抗生素",
    stock: 150,
    unit: "顆",
    price: 15,
    expiryDate: "2024-12-31",
    status: "normal"
  },
  {
    id: "MED-002",
    name: "普拿疼",
    enName: "Panadol",
    category: "止痛退燒",
    stock: 45,
    unit: "顆",
    price: 5,
    expiryDate: "2025-06-30",
    status: "low"
  },
  {
    id: "MED-003",
    name: "艾來",
    enName: "Allegra",
    category: "抗組織胺",
    stock: 200,
    unit: "顆",
    price: 12,
    expiryDate: "2024-10-15",
    status: "normal"
  },
  {
    id: "MED-004",
    name: "美鞭達挫",
    enName: "Mebendazole",
    category: "驅蟲藥",
    stock: 10,
    unit: "盒",
    price: 120,
    expiryDate: "2023-11-20",
    status: "expired"
  },
  {
    id: "MED-005",
    name: "愛克痰",
    enName: "Actein",
    category: "化痰藥",
    stock: 85,
    unit: "包",
    price: 8,
    expiryDate: "2025-01-20",
    status: "normal"
  },
  {
    id: "MED-006",
    name: "鼻福",
    enName: "Peace",
    category: "感冒綜合",
    stock: 300,
    unit: "顆",
    price: 6,
    expiryDate: "2024-08-30",
    status: "normal"
  }
];

export const PIE_DATA = [
  { name: '過敏性鼻炎', value: 35, fill: '#6366f1' }, // Indigo
  { name: '中耳炎', value: 25, fill: '#8b5cf6' },   // Violet
  { name: '扁桃腺炎', value: 20, fill: '#ec4899' }, // Pink
  { name: '聲帶息肉', value: 15, fill: '#a855f7' }, // Purple
  { name: '其他', value: 5, fill: '#94a3b8' },      // Slate
];

export const RECENT_PATIENTS = [
  { name: "張三", reason: "鼻塞", status: "已報到", statusColor: "bg-green-100 text-green-700" },
  { name: "李四", reason: "耳痛", status: "診治中", statusColor: "bg-purple-100 text-purple-700" },
  { name: "王五", reason: "喉嚨痛", status: "已完成", statusColor: "bg-gray-100 text-gray-700" },
  { name: "陳六", reason: "一般檢查", status: "預約中", statusColor: "bg-blue-100 text-blue-700" },
];

export const TODAY_APPOINTMENTS: Appointment[] = [
  { id: '1', patientName: '陳小明', time: '8:00 AM', type: '手術諮詢', status: 'pending', date: '2023-10-27', doctor: '王大明' },
  { id: '2', patientName: '林美玲', time: '12:00 AM', type: '手術諮詢', status: 'pending', date: '2023-10-27', doctor: '王大明' },
  { id: '3', patientName: '林美玲', time: '12:00 PM', type: '手術諮詢', status: 'pending', date: '2023-10-27', doctor: '王大明' },
  { id: '4', patientName: '李小明', time: '12:00 PM', type: '手術諮詢', status: 'pending', date: '2023-10-27', doctor: '王大明' },
];

export const WEEKLY_SCHEDULE = [
  // Monday
  { day: 0, start: 8, duration: 3, title: "初診", subtitle: "上午 8:00", type: "初診" },
  
  // Tuesday
  { day: 1, start: 12, duration: 2, title: "複診", subtitle: "下午 8:00", type: "複診" },
  { day: 1, start: 14, duration: 2, title: "手術諮詢", subtitle: "楊小明 (1:30)", type: "手術諮詢" },
  { day: 1, start: 16, duration: 2, title: "手術諮詢", subtitle: "林美玲 (1:30)", type: "手術諮詢" },

  // Wednesday
  { day: 2, start: 8, duration: 2, title: "初診", subtitle: "上午 8:00", type: "初診" },
  { day: 2, start: 12, duration: 2, title: "複診", subtitle: "下午 9:00", type: "複診" },
  { day: 2, start: 16, duration: 3, title: "手術諮詢", subtitle: "林美玲 (1:00)", type: "手術諮詢" },

  // Thursday
  { day: 3, start: 8, duration: 2, title: "初診", subtitle: "上午 8:00", type: "初診" },
  { day: 3, start: 10, duration: 2, title: "複診", subtitle: "上午 8:00", type: "複診" },
  { day: 3, start: 14, duration: 3, title: "手術諮詢", subtitle: "陳小明 (1:00)", type: "手術諮詢" },
  { day: 3, start: 17, duration: 2, title: "手術諮詢", subtitle: "林美玲 (1:00)", type: "手術諮詢" },
];