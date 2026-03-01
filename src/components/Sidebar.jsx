import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useAuthStore from '../store/authStore';
import { Button } from './ui/button';
import {
    LayoutDashboard,
    Briefcase,
    Search,
    MessageSquare,
    Users,
    LogOut,
    Menu,
    X,
    Scale,
    ShoppingBag,
    BarChart3,
    Bell,
    CreditCard,
    Sparkles,
    BookOpen
} from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
    const { t } = useTranslation();
    const location = useLocation();
    const { user, logout } = useAuthStore();

    const role = user?.role || 'lawyer'; // Default to lawyer for dev

    const links = [
        { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, roles: ['lawyer', 'litigant', 'clerk'] },
        { href: '/cases', label: 'Case Management', icon: Briefcase, roles: ['lawyer', 'clerk'] },
        { href: '/ai-assistant', label: 'AI Assistant', icon: Sparkles, roles: ['lawyer'] },
        { href: '/research', label: 'Legal Research', icon: BookOpen, roles: ['lawyer', 'clerk'] },
        { href: '/chat', label: 'Chat Rooms', icon: MessageSquare, roles: ['lawyer', 'clerk'] },
        { href: '/network', label: 'Network', icon: Users, roles: ['lawyer'] },
        { href: '/marketplace', label: 'Marketplace', icon: ShoppingBag, roles: ['lawyer'] },
        { href: '/elections', label: 'Elections', icon: Scale, roles: ['lawyer'] },
        { href: '/payments', label: 'Billing & Plans', icon: CreditCard, roles: ['lawyer', 'litigant'] },
        { href: '/analytics', label: 'Analytics', icon: BarChart3, roles: ['lawyer'] },
        { href: '/find-lawyer', label: 'Find a Lawyer', icon: Search, roles: ['litigant'] },

        { href: '/client/cases', label: 'My Cases', icon: Briefcase, roles: ['litigant'] },
        { href: '/notifications', label: 'Notifications', icon: Bell, roles: ['lawyer', 'litigant', 'clerk'] },
    ];

    const filteredLinks = links.filter(link => link.roles.includes(role));

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <aside className={`
        fixed top-0 left-0 z-50 h-screen w-64 bg-background border-r transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:block
      `}>
                <div className="flex h-full flex-col">
                    {/* Header */}
                    <div className="flex h-16 items-center px-6 bg-primary text-primary-foreground">
                        <div className="flex items-center gap-2 font-bold text-xl">
                            <img src="/src/assets/logo.png" alt="Pakistan Legal Nexus Logo" className="h-10 w-10 object-contain" />
                            <span>Pakistan Legal Nexus</span>
                        </div>
                        <button
                            className="ml-auto md:hidden text-primary-foreground"
                            onClick={() => setIsOpen(false)}
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                        {filteredLinks.map((link) => {
                            const Icon = link.icon;
                            const isActive = location.pathname === link.href || (link.href !== '/dashboard' && location.pathname.startsWith(link.href));

                            return (
                                <Link
                                    key={link.href}
                                    to={link.href}
                                    className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium
                    ${isActive
                                            ? 'bg-primary text-primary-foreground shadow-sm'
                                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                        }
                  `}
                                >
                                    <Icon className="h-5 w-5" />
                                    <span>{link.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Footer / User Profile */}
                    <div className="p-4 border-t">
                        <div className="flex items-center gap-3 mb-4 px-2">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
                                {user?.profile?.firstName?.[0] || 'U'}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate text-foreground">
                                    {user?.profile?.firstName} {user?.profile?.lastName}
                                </p>
                                <p className="text-xs text-muted-foreground truncate capitalize">
                                    {user?.role || 'User'}
                                </p>
                            </div>
                        </div>

                        <Button
                            variant="ghost"
                            className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground hover:bg-muted"
                            onClick={logout}
                        >
                            <LogOut className="h-4 w-4" />
                            <span>Logout</span>
                        </Button>
                    </div>
                </div>
            </aside>
        </>
    );
}
