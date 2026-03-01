import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            // Common
            welcome: 'Welcome to Pakistan Legal Nexus',
            login: 'Login',
            register: 'Register',
            logout: 'Logout',
            search: 'Search',
            loading: 'Loading...',
            save: 'Save',
            cancel: 'Cancel',
            delete: 'Delete',
            edit: 'Edit',
            submit: 'Submit',

            // Navigation
            dashboard: 'Dashboard',
            caseManagement: 'Case Management',
            research: 'Legal Research',
            network: 'Network',
            marketplace: 'Marketplace',
            chat: 'Chat Rooms',
            elections: 'Elections',
            analytics: 'Analytics',
            profile: 'Profile',

            // User Roles
            lawyer: 'Lawyer',
            litigant: 'Litigant',
            clerk: 'Law Clerk',

            // Subscription Tiers
            standard: 'Standard',
            gold: 'Gold',
            premium: 'Premium',
            platinum: 'Platinum',
        },
    },
    ur: {
        translation: {
            welcome: 'پاکستان لیگل نیکسس میں خوش آمدید',
            login: 'لاگ ان',
            register: 'رجسٹر',
            logout: 'لاگ آؤٹ',
            search: 'تلاش',
            loading: 'لوڈ ہو رہا ہے...',
            save: 'محفوظ کریں',
            cancel: 'منسوخ',
            delete: 'حذف کریں',
            edit: 'ترمیم',
            submit: 'جمع کرائیں',

            dashboard: 'ڈیش بورڈ',
            caseManagement: 'کیس مینجمنٹ',
            research: 'قانونی تحقیق',
            network: 'نیٹ ورک',
            marketplace: 'مارکیٹ',
            chat: 'چیٹ رومز',
            elections: 'انتخابات',
            analytics: 'تجزیات',
            profile: 'پروفائل',

            lawyer: 'وکیل',
            litigant: 'مدعی',
            clerk: 'قانونی کلرک',

            standard: 'معیاری',
            gold: 'گولڈ',
            premium: 'پریمیم',
            platinum: 'پلاٹینم',
        },
    },
    // We'll add other languages later
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'en', // default language
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: false,
        },
    });

export default i18n;
