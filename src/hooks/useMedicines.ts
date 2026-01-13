import { useState, useEffect, useCallback } from 'react';
import { Medicine } from '../../types';
import { medicineService } from '../services/medicineService';

export const useMedicines = () => {
    const [medicines, setMedicines] = useState<Medicine[]>([]);
    const [stats, setStats] = useState({ total: 0, low: 0, expired: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchMedicines = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const [data, statsData] = await Promise.all([
                medicineService.getAll(),
                medicineService.getStats(),
            ]);
            setMedicines(data);
            setStats(statsData);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch medicines');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchMedicines();
    }, [fetchMedicines]);

    const createMedicine = async (medicine: Omit<Medicine, 'id'>) => {
        const newMedicine = await medicineService.create(medicine);
        setMedicines(prev => [...prev, newMedicine]);
        await fetchMedicines(); // Refresh stats
        return newMedicine;
    };

    const updateMedicine = async (id: string, medicine: Partial<Medicine>) => {
        const updated = await medicineService.update(id, medicine);
        setMedicines(prev => prev.map(m => m.id === id ? updated : m));
        await fetchMedicines(); // Refresh stats
        return updated;
    };

    const updateStock = async (id: string, stock: number) => {
        const updated = await medicineService.updateStock(id, stock);
        setMedicines(prev => prev.map(m => m.id === id ? updated : m));
        await fetchMedicines(); // Refresh stats
        return updated;
    };

    const deleteMedicine = async (id: string) => {
        await medicineService.delete(id);
        setMedicines(prev => prev.filter(m => m.id !== id));
        await fetchMedicines(); // Refresh stats
    };

    const searchMedicines = async (query: string) => {
        if (!query.trim()) {
            await fetchMedicines();
            return;
        }
        const results = await medicineService.search(query);
        setMedicines(results);
    };

    const filterByStatus = async (status: 'normal' | 'low' | 'expired' | 'all') => {
        if (status === 'all') {
            await fetchMedicines();
            return;
        }
        const results = await medicineService.getByStatus(status);
        setMedicines(results);
    };

    return {
        medicines,
        stats,
        loading,
        error,
        refetch: fetchMedicines,
        createMedicine,
        updateMedicine,
        updateStock,
        deleteMedicine,
        searchMedicines,
        filterByStatus,
    };
};
