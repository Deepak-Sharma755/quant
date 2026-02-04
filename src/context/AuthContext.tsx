"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

// Reusing types roughly
export type UserProfile = {
    officialEmail?: string;
    name?: string;
    country?: string;
    age?: string;
    university?: string;
    status?: 'employed' | 'unemployed' | 'student';
};

export type SRSData = {
    interval: number;
    repetitions: number;
    ef: number;
    nextReview: string;
};

// Simplified User Object
export type User = {
    email: string;
    id: string; // Supabase ID
    profile: UserProfile;
    activity?: { [date: string]: number };
    srs?: { [questionId: number]: SRSData };
};

interface AuthContextType {
    user: User | null;
    loading: boolean;
    loginWithEmail: (email: string) => Promise<any>; // Magic Link
    verifyOtp: (email: string, token: string) => Promise<any>;
    logout: () => void;
    updateProfile: (data: UserProfile) => void;
    addActivity: (date: string) => void;
    updateSRS: (questionId: number, quality: number) => void;
    profileCompletion: number;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    loginWithEmail: async () => { },
    verifyOtp: async () => { },
    logout: () => { },
    updateProfile: () => { },
    addActivity: () => { },
    updateSRS: () => { },
    profileCompletion: 0,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [profileCompletion, setProfileCompletion] = useState(0);

    // Initial Load
    useEffect(() => {
        const init = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                await fetchUserData(session.user.id, session.user.email!);
            } else {
                setLoading(false);
            }

            // Listen for auth changes
            const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
                if (session?.user) {
                    await fetchUserData(session.user.id, session.user.email!);
                } else {
                    setUser(null);
                    setLoading(false);
                }
            });

            return () => subscription.unsubscribe();
        };
        init();
    }, []);

    const fetchUserData = async (userId: string, email: string) => {
        // Fetch profile + data from 'profiles' table
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();

        if (data) {
            const fullUser: User = {
                id: userId,
                email,
                profile: data.profile || {},
                activity: data.activity || {},
                srs: data.srs || {},
            };
            setUser(fullUser);
            calculateCompletion(fullUser.profile);
        } else {
            // Create profile if missing
            const newUser: User = {
                id: userId,
                email,
                profile: {},
                activity: {},
                srs: {},
            };
            await supabase.from('profiles').insert([{ id: userId, email, profile: {}, activity: {}, srs: {} }]);
            setUser(newUser);
        }
        setLoading(false);
    };

    const calculateCompletion = (profile: UserProfile) => {
        const fields = ['officialEmail', 'name', 'country', 'age', 'university', 'status'];
        const filled = fields.filter(f => !!profile[f as keyof UserProfile]);
        setProfileCompletion(Math.round((filled.length / fields.length) * 100));
    };

    const loginWithEmail = async (email: string) => {
        const { error } = await supabase.auth.signInWithOtp({ email });
        return { error };
    };

    const verifyOtp = async (email: string, token: string) => {
        const { data, error } = await supabase.auth.verifyOtp({ email, token, type: 'email' });
        return { data, error };
    };

    const logout = async () => {
        await supabase.auth.signOut();
        setUser(null);
    };

    // Database Updaters (Debounced ideally, but direct for now)
    const syncToDb = async (updatedUser: User) => {
        if (!updatedUser) return;
        await supabase.from('profiles').update({
            profile: updatedUser.profile,
            activity: updatedUser.activity,
            srs: updatedUser.srs
        }).eq('id', updatedUser.id);
    };

    const updateProfile = (data: Partial<UserProfile>) => {
        if (!user) return;
        const updated = { ...user, profile: { ...user.profile, ...data } };
        setUser(updated);
        calculateCompletion(updated.profile);
        syncToDb(updated);
    };

    const addActivity = (date: string) => {
        if (!user) return;
        const today = date || new Date().toISOString().split('T')[0];
        const currentActivity = user.activity || {};
        const count = currentActivity[today] || 0;
        const updated = {
            ...user,
            activity: { ...currentActivity, [today]: count + 1 }
        };
        setUser(updated);
        syncToDb(updated);
    };

    const updateSRS = (questionId: number, quality: number) => {
        if (!user) return;
        const srs = user.srs || {};
        const item = srs[questionId] || { interval: 0, repetitions: 0, ef: 2.5 };
        let interval, repetitions, ef;

        if (quality >= 3) {
            if (item.repetitions === 0) interval = 1;
            else if (item.repetitions === 1) interval = 6;
            else interval = Math.round(item.interval * item.ef);
            repetitions = item.repetitions + 1;
        } else {
            repetitions = 0;
            interval = 1;
        }

        ef = item.ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
        if (ef < 1.3) ef = 1.3;

        const nextReview = new Date();
        nextReview.setDate(nextReview.getDate() + interval);

        const updated = {
            ...user,
            srs: {
                ...srs,
                [questionId]: { interval, repetitions, ef, nextReview: nextReview.toISOString() }
            }
        };
        setUser(updated);
        syncToDb(updated);
    };

    return (
        <AuthContext.Provider value={{ user, loading, loginWithEmail, verifyOtp, logout, updateProfile, addActivity, updateSRS, profileCompletion }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
