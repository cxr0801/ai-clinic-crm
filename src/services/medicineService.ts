import { supabase } from '../lib/supabaseClient';
import { Medicine } from '../../types';

export interface MedicineDB {
    id: string;
    name: string;
    en_name: string | null;
    category: string | null;
    stock: number;
    unit: string | null;
    price: number | null;
    expiry_date: string | null;
    status: 'normal' | 'low' | 'expired';
    created_at: string;
    updated_at: string;
}

// Convert DB format to frontend format
const toMedicine = (m: MedicineDB): Medicine => ({
    id: m.id,
    name: m.name,
    enName: m.en_name || '',
    category: m.category || '',
    stock: m.stock,
    unit: m.unit || '',
    price: m.price || 0,
    expiryDate: m.expiry_date || '',
    status: m.status,
});

// Convert frontend format to DB format
const toMedicineDB = (m: Partial<Medicine>): Partial<MedicineDB> => ({
    name: m.name,
    en_name: m.enName,
    category: m.category,
    stock: m.stock,
    unit: m.unit,
    price: m.price,
    expiry_date: m.expiryDate,
    status: m.status,
});

export const medicineService = {
    async getAll(): Promise<Medicine[]> {
        const { data, error } = await supabase
            .from('medicines')
            .select('*')
            .order('name');

        if (error) throw error;
        return (data || []).map(toMedicine);
    },

    async getById(id: string): Promise<Medicine | null> {
        const { data, error } = await supabase
            .from('medicines')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') return null;
            throw error;
        }
        return data ? toMedicine(data) : null;
    },

    async getByStatus(status: 'normal' | 'low' | 'expired'): Promise<Medicine[]> {
        const { data, error } = await supabase
            .from('medicines')
            .select('*')
            .eq('status', status)
            .order('name');

        if (error) throw error;
        return (data || []).map(toMedicine);
    },

    async create(medicine: Omit<Medicine, 'id'>): Promise<Medicine> {
        const { data, error } = await supabase
            .from('medicines')
            .insert(toMedicineDB(medicine))
            .select()
            .single();

        if (error) throw error;
        return toMedicine(data);
    },

    async update(id: string, medicine: Partial<Medicine>): Promise<Medicine> {
        const { data, error } = await supabase
            .from('medicines')
            .update({ ...toMedicineDB(medicine), updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return toMedicine(data);
    },

    async updateStock(id: string, stock: number): Promise<Medicine> {
        const status = stock <= 0 ? 'expired' : stock < 50 ? 'low' : 'normal';
        return this.update(id, { stock, status });
    },

    async delete(id: string): Promise<void> {
        const { error } = await supabase
            .from('medicines')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    async search(query: string): Promise<Medicine[]> {
        const { data, error } = await supabase
            .from('medicines')
            .select('*')
            .or(`name.ilike.%${query}%,en_name.ilike.%${query}%,category.ilike.%${query}%`)
            .order('name');

        if (error) throw error;
        return (data || []).map(toMedicine);
    },

    async getLowStockCount(): Promise<number> {
        const { count, error } = await supabase
            .from('medicines')
            .select('*', { count: 'exact', head: true })
            .eq('status', 'low');

        if (error) throw error;
        return count || 0;
    },

    async getExpiredCount(): Promise<number> {
        const { count, error } = await supabase
            .from('medicines')
            .select('*', { count: 'exact', head: true })
            .eq('status', 'expired');

        if (error) throw error;
        return count || 0;
    },

    async getStats(): Promise<{ total: number; low: number; expired: number }> {
        const [total, low, expired] = await Promise.all([
            supabase.from('medicines').select('*', { count: 'exact', head: true }),
            this.getLowStockCount(),
            this.getExpiredCount(),
        ]);

        return {
            total: total.count || 0,
            low,
            expired,
        };
    },
};
