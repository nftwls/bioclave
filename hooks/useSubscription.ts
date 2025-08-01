import { useState, useCallback } from 'react';
import type { UserProfile } from '../types';

const JOURNAL_ENTRIES_KEY = 'journalEntries';

export const useSubscription = () => {
    // Simulación de un perfil de usuario
    const [userProfile] = useState<UserProfile>({
        name: 'Alex Ríos',
        email: 'alex.rios@email.com',
    });
    
    const isAllowedToSearch = true;

    const logout = useCallback(() => {
        // Clear all app-related data from localStorage
        localStorage.removeItem(JOURNAL_ENTRIES_KEY);
        localStorage.removeItem('disclaimerShown');
        localStorage.removeItem('bioclave_locale');
        window.location.reload();
    }, []);

    return {
        isAllowedToSearch,
        logout,
        userProfile
    };
};