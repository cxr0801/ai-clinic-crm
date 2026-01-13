import { useState, useEffect, useCallback } from 'react';
import { Appointment } from '../../types';
import { appointmentService } from '../services/appointmentService';

export const useAppointments = (date?: string) => {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchAppointments = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = date
                ? await appointmentService.getByDate(date)
                : await appointmentService.getAll();
            setAppointments(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch appointments');
        } finally {
            setLoading(false);
        }
    }, [date]);

    useEffect(() => {
        fetchAppointments();
    }, [fetchAppointments]);

    const createAppointment = async (appointment: Omit<Appointment, 'id'> & { patientId?: string }) => {
        const newAppointment = await appointmentService.create(appointment);
        setAppointments(prev => [...prev, newAppointment]);
        return newAppointment;
    };

    const updateAppointment = async (id: string, appointment: Partial<Appointment>) => {
        const updated = await appointmentService.update(id, appointment);
        setAppointments(prev => prev.map(a => a.id === id ? updated : a));
        return updated;
    };

    const updateStatus = async (id: string, status: 'pending' | 'completed' | 'cancelled') => {
        return updateAppointment(id, { status });
    };

    const deleteAppointment = async (id: string) => {
        await appointmentService.delete(id);
        setAppointments(prev => prev.filter(a => a.id !== id));
    };

    return {
        appointments,
        loading,
        error,
        refetch: fetchAppointments,
        createAppointment,
        updateAppointment,
        updateStatus,
        deleteAppointment,
    };
};

export const useTodayAppointments = () => {
    const today = new Date().toISOString().split('T')[0];
    return useAppointments(today);
};
