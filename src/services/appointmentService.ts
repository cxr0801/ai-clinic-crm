import { supabase } from '../lib/supabaseClient';
import { Appointment } from '../../types';

export interface AppointmentDB {
    id: string;
    patient_id: string | null;
    patient_name: string;
    appointment_date: string;
    appointment_time: string;
    type: '初診' | '複診' | '手術諮詢';
    status: 'pending' | 'completed' | 'cancelled';
    doctor: string | null;
    notes: string | null;
    created_at: string;
    updated_at: string;
}

// Convert DB format to frontend format
const toAppointment = (a: AppointmentDB): Appointment => ({
    id: a.id,
    patientName: a.patient_name,
    date: a.appointment_date,
    time: a.appointment_time,
    type: a.type,
    status: a.status,
    doctor: a.doctor || '',
});

// Convert frontend format to DB format
const toAppointmentDB = (a: Partial<Appointment> & { patientId?: string }): Partial<AppointmentDB> => ({
    patient_id: a.patientId,
    patient_name: a.patientName,
    appointment_date: a.date,
    appointment_time: a.time,
    type: a.type,
    status: a.status,
    doctor: a.doctor,
});

export const appointmentService = {
    async getAll(): Promise<Appointment[]> {
        const { data, error } = await supabase
            .from('appointments')
            .select('*')
            .order('appointment_date', { ascending: true })
            .order('appointment_time', { ascending: true });

        if (error) throw error;
        return (data || []).map(toAppointment);
    },

    async getByDate(date: string): Promise<Appointment[]> {
        const { data, error } = await supabase
            .from('appointments')
            .select('*')
            .eq('appointment_date', date)
            .order('appointment_time', { ascending: true });

        if (error) throw error;
        return (data || []).map(toAppointment);
    },

    async getToday(): Promise<Appointment[]> {
        const today = new Date().toISOString().split('T')[0];
        return this.getByDate(today);
    },

    async getByDateRange(startDate: string, endDate: string): Promise<Appointment[]> {
        const { data, error } = await supabase
            .from('appointments')
            .select('*')
            .gte('appointment_date', startDate)
            .lte('appointment_date', endDate)
            .order('appointment_date', { ascending: true })
            .order('appointment_time', { ascending: true });

        if (error) throw error;
        return (data || []).map(toAppointment);
    },

    async create(appointment: Omit<Appointment, 'id'> & { patientId?: string }): Promise<Appointment> {
        const { data, error } = await supabase
            .from('appointments')
            .insert(toAppointmentDB(appointment))
            .select()
            .single();

        if (error) throw error;
        return toAppointment(data);
    },

    async update(id: string, appointment: Partial<Appointment>): Promise<Appointment> {
        const { data, error } = await supabase
            .from('appointments')
            .update({ ...toAppointmentDB(appointment), updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return toAppointment(data);
    },

    async updateStatus(id: string, status: 'pending' | 'completed' | 'cancelled'): Promise<Appointment> {
        return this.update(id, { status });
    },

    async delete(id: string): Promise<void> {
        const { error } = await supabase
            .from('appointments')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    async getTodayCount(): Promise<number> {
        const today = new Date().toISOString().split('T')[0];
        const { count, error } = await supabase
            .from('appointments')
            .select('*', { count: 'exact', head: true })
            .eq('appointment_date', today);

        if (error) throw error;
        return count || 0;
    },
};
