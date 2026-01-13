-- =============================================
-- AI Clinic CRM Database Schema for Supabase
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- Profiles Table (extends Supabase auth.users)
-- =============================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT,
    full_name TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'staff',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
        NEW.raw_user_meta_data->>'avatar_url'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =============================================
-- Patients Table
-- =============================================
CREATE TABLE IF NOT EXISTS public.patients (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    en_name TEXT,
    dob DATE,
    gender TEXT CHECK (gender IN ('男', '女')),
    phone TEXT,
    email TEXT,
    avatar TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on patients
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;

-- Patients policies (all authenticated users can access)
CREATE POLICY "Authenticated users can view patients" ON public.patients
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can insert patients" ON public.patients
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update patients" ON public.patients
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete patients" ON public.patients
    FOR DELETE TO authenticated USING (true);

-- =============================================
-- Appointments Table
-- =============================================
CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE,
    patient_name TEXT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    type TEXT CHECK (type IN ('初診', '複診', '手術諮詢')),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled')),
    doctor TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on appointments
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- Appointments policies
CREATE POLICY "Authenticated users can view appointments" ON public.appointments
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can insert appointments" ON public.appointments
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update appointments" ON public.appointments
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete appointments" ON public.appointments
    FOR DELETE TO authenticated USING (true);

-- =============================================
-- Medical Records Table
-- =============================================
CREATE TABLE IF NOT EXISTS public.medical_records (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE NOT NULL,
    record_date DATE NOT NULL,
    diagnosis TEXT,
    symptoms TEXT,
    doctor TEXT,
    notes TEXT,
    treatment_plan TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on medical_records
ALTER TABLE public.medical_records ENABLE ROW LEVEL SECURITY;

-- Medical Records policies
CREATE POLICY "Authenticated users can view medical records" ON public.medical_records
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can insert medical records" ON public.medical_records
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update medical records" ON public.medical_records
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete medical records" ON public.medical_records
    FOR DELETE TO authenticated USING (true);

-- =============================================
-- Medicines Table
-- =============================================
CREATE TABLE IF NOT EXISTS public.medicines (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    en_name TEXT,
    category TEXT,
    stock INTEGER DEFAULT 0,
    unit TEXT,
    price DECIMAL(10, 2),
    expiry_date DATE,
    status TEXT DEFAULT 'normal' CHECK (status IN ('normal', 'low', 'expired')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on medicines
ALTER TABLE public.medicines ENABLE ROW LEVEL SECURITY;

-- Medicines policies
CREATE POLICY "Authenticated users can view medicines" ON public.medicines
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated users can insert medicines" ON public.medicines
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update medicines" ON public.medicines
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete medicines" ON public.medicines
    FOR DELETE TO authenticated USING (true);

-- =============================================
-- Insert Sample Data
-- =============================================

-- Sample Patients
INSERT INTO public.patients (name, en_name, dob, gender, phone, email, avatar) VALUES
('李小明', 'Li Xiaoming', '1990-05-15', '男', '+86 136-1234-5678', 'li.xiaoming@email.com', 'https://picsum.photos/200/200?random=1'),
('張美玲', 'Zhang Meiling', '1985-08-22', '女', '+86 138-8765-4321', 'zhang.meiling@email.com', 'https://picsum.photos/200/200?random=2'),
('王大華', 'Wang Dahua', '1978-12-03', '男', '+86 139-2468-1357', 'wang.dahua@email.com', 'https://picsum.photos/200/200?random=3');

-- Sample Medicines
INSERT INTO public.medicines (name, en_name, category, stock, unit, price, expiry_date, status) VALUES
('安滅菌', 'Augmentin', '抗生素', 150, '顆', 15.00, '2025-12-31', 'normal'),
('普拿疼', 'Panadol', '止痛退燒', 45, '顆', 5.00, '2026-06-30', 'low'),
('艾來', 'Allegra', '抗組織胺', 200, '顆', 12.00, '2025-10-15', 'normal'),
('美鞭達挫', 'Mebendazole', '驅蟲藥', 10, '盒', 120.00, '2024-11-20', 'expired'),
('愛克痰', 'Actein', '化痰藥', 85, '包', 8.00, '2026-01-20', 'normal'),
('鼻福', 'Peace', '感冒綜合', 300, '顆', 6.00, '2025-08-30', 'normal');

-- Sample Appointments
INSERT INTO public.appointments (patient_name, appointment_date, appointment_time, type, status, doctor) VALUES
('陳小明', CURRENT_DATE, '08:00', '手術諮詢', 'pending', '王大明'),
('林美玲', CURRENT_DATE, '12:00', '手術諮詢', 'pending', '王大明'),
('李小明', CURRENT_DATE, '14:00', '初診', 'pending', '王大明'),
('張美玲', CURRENT_DATE + 1, '09:30', '複診', 'pending', '林醫生');
