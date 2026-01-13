import { useState, useEffect, useCallback } from 'react';
import { Patient } from '../../types';
import { patientService } from '../services/patientService';

export const usePatients = () => {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchPatients = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await patientService.getAll();
            setPatients(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch patients');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchPatients();
    }, [fetchPatients]);

    const createPatient = async (patient: Omit<Patient, 'id'>) => {
        const newPatient = await patientService.create(patient);
        setPatients(prev => [newPatient, ...prev]);
        return newPatient;
    };

    const updatePatient = async (id: string, patient: Partial<Patient>) => {
        const updated = await patientService.update(id, patient);
        setPatients(prev => prev.map(p => p.id === id ? updated : p));
        return updated;
    };

    const deletePatient = async (id: string) => {
        await patientService.delete(id);
        setPatients(prev => prev.filter(p => p.id !== id));
    };

    const searchPatients = async (query: string) => {
        if (!query.trim()) {
            await fetchPatients();
            return;
        }
        const results = await patientService.search(query);
        setPatients(results);
    };

    return {
        patients,
        loading,
        error,
        refetch: fetchPatients,
        createPatient,
        updatePatient,
        deletePatient,
        searchPatients,
    };
};
