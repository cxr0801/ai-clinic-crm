import React from 'react';

export enum View {
  DASHBOARD = 'DASHBOARD',
  PATIENTS = 'PATIENTS',
  RESERVATIONS = 'RESERVATIONS',
  MEDICATIONS = 'MEDICATIONS',
  FINANCE = 'FINANCE',
  SETTINGS = 'SETTINGS'
}

export interface Patient {
  id: string;
  name: string;
  enName: string;
  dob: string;
  gender: '男' | '女';
  phone: string;
  email: string;
  avatar: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  time: string;
  type: '初診' | '複診' | '手術諮詢';
  status: 'pending' | 'completed' | 'cancelled';
  date: string; // YYYY-MM-DD
  doctor: string;
}

export interface MedicalRecord {
  id: string;
  date: string;
  diagnosis: string;
  symptoms: string;
  doctor: string;
  notes: string;
  plan: string;
}

export interface Medicine {
  id: string;
  name: string;
  enName: string;
  category: string;
  stock: number;
  unit: string;
  price: number;
  expiryDate: string;
  status: 'normal' | 'low' | 'expired';
}

export interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  colorClass: string;
}