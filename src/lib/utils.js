import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges Tailwind CSS classes with proper precedence
 */
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

/**
 * Format date to localized string
 */
export function formatDate(date, locale = 'en') {
    return new Date(date).toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

/**
 * Format date with time
 */
export function formatDateTime(date, locale = 'en') {
    return new Date(date).toLocaleString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

/**
 * Truncate text to specified length
 */
export function truncateText(text, maxLength = 100) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

/**
 * Generate initials from name
 */
export function getInitials(name) {
    return name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
}

/**
 * Format file size
 */
export function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Debounce function
 */
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Check if user is lawyer
 */
export function isLawyer(user) {
    return user?.role === 'lawyer';
}

/**
 * Check if user is litigant
 */
export function isLitigant(user) {
    return user?.role === 'litigant';
}

/**
 * Check if user is clerk
 */
export function isClerk(user) {
    return user?.role === 'clerk';
}

/**
 * Get user tier color
 */
export function getTierColor(tier) {
    const colors = {
        standard: 'bg-gray-500',
        gold: 'bg-yellow-500',
        premium: 'bg-purple-500',
        platinum: 'bg-blue-500',
    };
    return colors[tier] || colors.standard;
}
