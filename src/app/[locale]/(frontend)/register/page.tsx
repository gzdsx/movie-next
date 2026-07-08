'use client';

import {useTranslations} from "next-intl";

export default function Register() {
    const t = useTranslations('auth');
    return (
        <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
            <div className="bg-gray-800 p-8 rounded-lg w-full max-w-md">
                <h1 className="text-2xl font-bold mb-6 text-center">{t('registerTitle')}</h1>
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">{t('username')}</label>
                        <input type="text" className="w-full p-2 bg-gray-700 rounded"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">{t('email')}</label>
                        <input type="email" className="w-full p-2 bg-gray-700 rounded"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">{t('password')}</label>
                        <input type="password" className="w-full p-2 bg-gray-700 rounded"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">{t('confirmPassword')}</label>
                        <input type="password" className="w-full p-2 bg-gray-700 rounded"/>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 p-2 rounded hover:bg-blue-700">
                        {t('register')}
                    </button>
                </form>
            </div>
        </div>
    );
}
