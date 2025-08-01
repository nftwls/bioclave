import React from 'react';
import { useSubscription } from '../hooks/useSubscription';
import { useLocalization } from '../context/LocalizationContext';

export const ProfileView: React.FC = () => {
    const { userProfile, logout } = useSubscription();
    const { t } = useLocalization();

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <h2 className="text-2xl font-bold text-teal-700 mb-4">{t('profile_title')}</h2>
                <div className="w-24 h-24 rounded-full bg-teal-100 mx-auto mb-4 flex items-center justify-center">
                     <span className="text-4xl text-teal-600 font-bold">{userProfile.name.charAt(0)}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{userProfile.name}</h3>
                <p className="text-gray-500">{userProfile.email}</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold text-gray-700 mb-4">{t('profile_settings_title')}</h3>
                <button
                    onClick={logout}
                    className="w-full bg-red-500 text-white font-bold py-3 px-4 rounded-full hover:bg-red-600 transition-colors duration-300"
                >
                    {t('profile_logout_button')}
                </button>
                 <p className="text-xs text-gray-500 mt-2 text-center">{t('profile_logout_description')}</p>
            </div>
        </div>
    );
};