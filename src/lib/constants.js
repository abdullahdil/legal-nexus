// User Roles
export const USER_ROLES = {
    LAWYER: 'lawyer',
    LITIGANT: 'litigant',
    CLERK: 'clerk',
};

// Subscription Tiers
export const SUBSCRIPTION_TIERS = {
    STANDARD: 'standard',
    GOLD: 'gold',
    PREMIUM: 'premium',
    PLATINUM: 'platinum',
};

// Case Status
export const CASE_STATUS = {
    PENDING: 'pending',
    ACTIVE: 'active',
    CLOSED: 'closed',
};

// Product Categories
export const PRODUCT_CATEGORIES = {
    BOOKS: 'books',
    ROBES: 'robes',
    FURNITURE: 'furniture',
    OTHER: 'other',
};

// Chat Room Types
export const CHAT_ROOM_TYPES = {
    BAR: 'bar',
    CLERKS: 'clerks',
};

// Election Types
export const ELECTION_TYPES = {
    BAR_COUNCIL: 'bar_council',
    PROVINCIAL_BAR: 'provincial_bar',
};

// Election Status
export const ELECTION_STATUS = {
    UPCOMING: 'upcoming',
    ACTIVE: 'active',
    CLOSED: 'closed',
};

// Bar Associations
export const BAR_ASSOCIATIONS = [
    'Lahore High Court Bar',
    'Islamabad High Court Bar',
    'Sindh High Court Bar',
    'Peshawar High Court Bar',
    'Balochistan High Court Bar',
    'Gilgit-Baltistan Bar',
    'Kashmir Bar',
    'Pakistan Bar Council',
];

// Languages
export const LANGUAGES = {
    en: 'English',
    ur: 'اردو',
    sd: 'سنڌي',
    ps: 'پښتو',
    bal: 'بلوچی',
    ar: 'العربية',
    zh: '中文',
    fr: 'Français',
    nl: 'Nederlands',
};

// API Endpoints (relative to base URL)
export const API_ENDPOINTS = {
    // Auth
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh',
    VERIFY_BAR_LICENSE: '/auth/verify-bar-license',

    // Cases
    CASES: '/cases',
    CASE_DETAILS: (id) => `/cases/${id}`,
    CASE_DOCUMENTS: (id) => `/cases/${id}/documents`,
    DAILY_CAUSE_LIST: '/cases/cause-list',

    // Research
    ACTS: '/research/acts',
    FORMS: '/research/forms',
    CASE_LAWS: '/research/case-laws',

    // Users
    USERS: '/users',
    LAWYERS: '/users/lawyers',
    LAWYER_PROFILE: (id) => `/users/lawyers/${id}`,

    // Marketplace
    PRODUCTS: '/marketplace/products',
    PRODUCT_DETAILS: (id) => `/marketplace/products/${id}`,
    MY_LISTINGS: '/marketplace/my-listings',

    // Chat
    CHAT_ROOMS: '/chat/rooms',
    MESSAGES: (roomId) => `/chat/rooms/${roomId}/messages`,

    // Elections
    ELECTIONS: '/elections',
    VOTE: (electionId) => `/elections/${electionId}/vote`,
    RESULTS: (electionId) => `/elections/${electionId}/results`,

    // Analytics
    LAWYER_ANALYTICS: '/analytics/lawyer',
    ADMIN_ANALYTICS: '/analytics/admin',

    // AI
    AI_CONTRACT_DRAFT: '/ai/contract-draft',
    AI_RESEARCH: '/ai/research',
};

export default {
    USER_ROLES,
    SUBSCRIPTION_TIERS,
    CASE_STATUS,
    PRODUCT_CATEGORIES,
    CHAT_ROOM_TYPES,
    ELECTION_TYPES,
    ELECTION_STATUS,
    BAR_ASSOCIATIONS,
    LANGUAGES,
    API_ENDPOINTS,
};
