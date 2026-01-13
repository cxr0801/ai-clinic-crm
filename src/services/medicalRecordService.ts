import { supabase } from '../lib/supabaseClient';
import { MedicalRecord } from '../../types';

export interface MedicalRecordDB {
    id: string;
    patient_id: string;
    record_date: string;
    diagnosis: string | null;
    symptoms: string | null;
    doctor: string | null;
    notes: string | null;
    treatment_plan: string | null;
    created_at: string;
    updated_at: string;
}

// Convert DB format to frontend format
const toMedicalRecord = (r: MedicalRecordDB): MedicalRecord => ({
    id: r.id,
    date: r.record_date,
    diagnosis: r.diagnosis || '',
    symptoms: r.symptoms || '',
    doctor: r.doctor || '',
    notes: r.notes || '',
    plan: r.treatment_plan || '',
});

// Convert frontend format to DB format
const toMedicalRecordDB = (r: Partial<MedicalRecord> & { patientId?: string }): Partial<MedicalRecordDB> => ({
    patient_id: r.patientId,
    record_date: r.date,
    diagnosis: r.diagnosis,
    symptoms: r.symptoms,
    doctor: r.doctor,
    notes: r.notes,
    treatment_plan: r.plan,
});

export const medicalRecordService = {
    async getByPatient(patientId: string): Promise<MedicalRecord[]> {
        const { data, error } = await supabase
            .from('medical_records')
            .select('*')
            .eq('patient_id', patientId)
            .order('record_date', { ascending: false });

        if (error) throw error;
        return (data || []).map(toMedicalRecord);
    },

    async getById(id: string): Promise<MedicalRecord | null> {
        const { data, error } = await supabase
            .from('medical_records')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') return null;
            throw error;
        }
        return data ? toMedicalRecord(data) : null;
    },

    async create(record: Omit<MedicalRecord, 'id'> & { patientId: string }): Promise<MedicalRecord> {
        const { data, error } = await supabase
            .from('medical_records')
            .insert(toMedicalRecordDB(record))
            .select()
            .single();

        if (error) throw error;
        return toMedicalRecord(data);
    },

    async update(id: string, record: Partial<MedicalRecord>): Promise<MedicalRecord> {
        const { data, error } = await supabase
            .from('medical_records')
            .update({ ...toMedicalRecordDB(record), updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return toMedicalRecord(data);
    },

    async delete(id: string): Promise<void> {
        const { error } = await supabase
            .from('medical_records')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    async getRecentRecords(limit: number = 10): Promise<MedicalRecord[]> {
        const { data, error } = await supabase
            .from('medical_records')
            .select('*')
            .order('record_date', { ascending: false })
            .limit(limit);

        if (error) throw error;
        return (data || []).map(toMedicalRecord);
    },
};
