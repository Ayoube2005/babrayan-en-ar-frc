// src/components/IntlProviderClient.js
'use client';

import React, { useState, useEffect } from 'react';
import { IntlProvider } from 'react-intl';

// Importez vos messages de traduction
import enMessages from '@/locales/en.json';
import frMessages from '@/locales/fr.json';
import arMessages from '@/locales/ar.json'; // <-- AJOUTÉ : Importez le fichier de traduction arabe

// Mappez vos messages par langue
const messagesMap = {
    en: enMessages,
    fr: frMessages,
    ar: arMessages, // <-- AJOUTÉ : Ajoutez la clé pour l'arabe
};

// Fonction utilitaire pour charger les messages
const loadMessages = (lang) => messagesMap[lang] || enMessages; // Fallback à l'anglais

export function IntlProviderClient({ children }) {
    const [currentLocale, setCurrentLocale] = useState('fr'); // Langue par défaut
    const [isClient, setIsClient] = useState(false); // Pour s'assurer que localStorage est appelé côté client

    useEffect(() => {
        setIsClient(true); // Indique que le composant est monté côté client
        if (typeof window !== 'undefined') { // Vérification explicite pour le navigateur
            const savedLocale = localStorage.getItem('userLocale');
            if (savedLocale && messagesMap[savedLocale]) {
                setCurrentLocale(savedLocale);
            } else {
                const browserLocale = navigator.language.split('-')[0];
                if (messagesMap[browserLocale]) {
                    setCurrentLocale(browserLocale);
                }
            }
        }
    }, []);

    // Gérer la direction du texte (RTL/LTR) pour le document HTML
    useEffect(() => {
        if (isClient) { // S'assurer que le DOM est disponible
            document.documentElement.setAttribute('dir', currentLocale === 'ar' ? 'rtl' : 'ltr');
        }
    }, [currentLocale, isClient]); // Dépendance sur la locale et le flag client

    return (
        <IntlProvider locale={currentLocale} messages={loadMessages(currentLocale)}>
            {children}
        </IntlProvider>
    );
}

export const LocaleContext = React.createContext(null);

export function IntlProviderWithLocaleChanger({ children }) {
    const [currentLocale, setCurrentLocale] = useState('fr');
    const [isClient, setIsClient] = useState(false); // Pour s'assurer que localStorage est appelé côté client

    useEffect(() => {
        setIsClient(true);
        if (typeof window !== 'undefined') {
            const savedLocale = localStorage.getItem('userLocale');
            if (savedLocale && messagesMap[savedLocale]) {
                setCurrentLocale(savedLocale);
            }
        }
    }, []);

    const handleLocaleChange = (newLocale) => {
        if (messagesMap[newLocale]) {
            setCurrentLocale(newLocale);
            if (typeof window !== 'undefined') {
                localStorage.setItem('userLocale', newLocale);
            }
        }
    };

    // Gérer la direction du texte (RTL/LTR) pour le document HTML
    useEffect(() => {
        if (isClient) {
            document.documentElement.setAttribute('dir', currentLocale === 'ar' ? 'rtl' : 'ltr');
        }
    }, [currentLocale, isClient]);

    return (
        <IntlProvider locale={currentLocale} messages={loadMessages(currentLocale)}>
            <LocaleContext.Provider value={{ currentLocale, changeLocale: handleLocaleChange }}>
                {children}
            </LocaleContext.Provider>
        </IntlProvider>
    );
}