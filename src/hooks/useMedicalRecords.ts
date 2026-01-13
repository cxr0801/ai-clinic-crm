import { useState, useEffect, useCallback } from 'react';
import { MedicalRecord } from '../../types';
import { medicalRecordService } from '../services/medicalRecordService';

export const useMedicalRecords = (patientId?: string) => {
    const [records, setRecords] = useState<MedicalRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchRecords = useCallback(async () => {
        if (!patientId) {
            setLoading(false);
            return;
        }
        try {
            setLoading(true);
            setError(null);
            const data = await medicalRecordService.getByPatient(patientId);
            setRecords(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch medical records');
        } finally {
            setLoading(false);
        }
    }, [patientId]);

    useEffect(() => {
        fetchRecords();
    }, [fetchRecords]);

    const createRecord = async (record: Omit<MedicalRecord, 'id'>) => {
        if (!patientId) throw new Error('Patient ID is required');
        const newRecord = await medicalRecordService.create({ ...record, patientId });
        setRecords(prev => [newRecord, ...prev]);
        return newRecord;
    };

    const updateRecord = async (id: string, record: Partial<MedicalRecord>) => {
        const updated = await medicalRecordService.update(id, record);
        setRecords(prev => prev.map(r => r.id === id ? updated : r));
        return updated;
    };

    const deleteRecord = async (id: string) => {
        await medicalRecordService.delete(id);
        setRecords(prev => prev.filter(r => r.id !== id));
    };

    return {
        records,
        loading,
        error,
        refetch: fetchRecords,
        createRecord,
        updateRecord,
        deleteRecord,
    };
};
