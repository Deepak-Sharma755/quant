"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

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

export type User = {
    email: string;
    isLoggedIn: boolean;
    profile: UserProfile;
    activity?: { [date: string]: number };
    srs?: { [questionId: number]: SRSData };
};

interface AuthContextType {
    user: User | null;
    login: (email: string) => void;
    logout: () => void;
    updateProfile: (data: UserProfile) => void;
    addActivity: (date: string) => void;
    updateSRS: (questionId: number, quality: number) => void;
    profileCompletion: number;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    login: () => { },
    logout: () => { },
    updateProfile: () => { },
    addActivity: () => { },
    updateSRS: () => { },
    profileCompletion: 0,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profileCompletion, setProfileCompletion] = useState(0);

    useEffect(() => {
        const saved = localStorage.getItem('jq_user');
        if (saved) {
            setUser(JSON.parse(saved));
        }
    }, []);

    useEffect(() => {
        if (user) {
            localStorage.setItem('jq_user', JSON.stringify(user));
            calculateCompletion(user.profile);
        } else {
            setProfileCompletion(0);
        }
    }, [user]);

    const calculateCompletion = (profile: UserProfile) => {
        const fields = ['officialEmail', 'name', 'country', 'age', 'university', 'status'];
        const filled = fields.filter(f => !!profile[f as keyof UserProfile]);
        setProfileCompletion(Math.round((filled.length / fields.length) * 100));
    };

    const login = (email: string) => {
        const newUser: User = {
            email,
            isLoggedIn: true,
            profile: user?.profile || {}
        };
        setUser(newUser);
    };

    const updateProfile = (data: Partial<UserProfile>) => {
        if (!user) return;
        const updated = { ...user, profile: { ...user.profile, ...data } };
        setUser(updated);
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
    };

    const updateSRS = (questionId: number, quality: number) => {
        // Simple SM-2 inspired logic
        // Quality: 0-5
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
                [questionId]: {
                    interval,
                    repetitions,
                    ef,
                    nextReview: nextReview.toISOString()
                }
            }
        };
        setUser(updated);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('jq_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, updateProfile, addActivity, updateSRS, profileCompletion }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
