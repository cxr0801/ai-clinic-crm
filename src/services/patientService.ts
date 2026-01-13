import { supabase } from '../lib/supabaseClient';
import { Patient } from '../../types';

export interface PatientDB {
    id: string;
    name: string;
    en_name: string | null;
    dob: string | null;
    gender: '男' | '女' | null;
    phone: string | null;
    email: string | null;
    avatar: string | null;
    created_at: string;
    updated_at: string;
}

// Convert DB format to frontend format
const toPatient = (p: PatientDB): Patient => ({
    id: p.id,
    name: p.name,
    enName: p.en_name || '',
    dob: p.dob || '',
    gender: p.gender || '男',
    phone: p.phone || '',
    email: p.email || '',
    avatar: p.avatar || 'https://picsum.photos/200/200',
});

// Convert frontend format to DB format
const toPatientDB = (p: Partial<Patient>): Partial<PatientDB> => ({
    name: p.name,
    en_name: p.enName,
    dob: p.dob,
    gender: p.gender,
    phone: p.phone,
    email: p.email,
    avatar: p.avatar,
});

export const patientService = {
    async getAll(): Promise<Patient[]> {
        const { data, error } = await supabase
            .from('patients')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return (data || []).map(toPatient);
    },

    async getById(id: string): Promise<Patient | null> {
        const { data, error } = await supabase
            .from('patients')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') return null;
            throw error;
        }
        return data ? toPatient(data) : null;
    },

    async create(patient: Omit<Patient, 'id'>): Promise<Patient> {
        const { data, error } = await supabase
            .from('patients')
            .insert(toPatientDB(patient))
            .select()
            .single();

        if (error) throw error;
        return toPatient(data);
    },

    async update(id: string, patient: Partial<Patient>): Promise<Patient> {
        const { data, error } = await supabase
            .from('patients')
            .update({ ...toPatientDB(patient), updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return toPatient(data);
    },

    async delete(id: string): Promise<void> {
        const { error } = await supabase
            .from('patients')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    async search(query: string): Promise<Patient[]> {
        const { data, error } = await supabase
            .from('patients')
            .select('*')
            .or(`name.ilike.%${query}%,en_name.ilike.%${query}%,phone.ilike.%${query}%`)
            .order('name');

        if (error) throw error;
        return (data || []).map(toPatient);
    },
};
