import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

export default function Home() {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="bg-primary text-primary-foreground shadow-lg">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Pakistan Legal Nexus</h1>
                    <div className="flex items-center gap-4">
                        {/* Language Switcher */}
                        <select
                            onChange={(e) => changeLanguage(e.target.value)}
                            value={i18n.language}
                            className="px-3 py-2 rounded-md bg-primary-foreground text-primary border-0"
                        >
                            <option value="en">English</option>
                            <option value="ur">اردو</option>
                        </select>

                        {isAuthenticated ? (
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="px-4 py-2 bg-white text-primary rounded-md hover:bg-gray-100 font-medium"
                            >
                                {t('dashboard')}
                            </button>
                        ) : (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => navigate('/login')}
                                    className="px-4 py-2 bg-white text-primary rounded-md hover:bg-gray-100 font-medium"
                                >
                                    {t('login')}
                                </button>
                                <button
                                    onClick={() => navigate('/register')}
                                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 font-medium"
                                >
                                    {t('register')}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <main className="flex-1">
                <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-5xl font-bold mb-6 text-foreground">
                            {t('welcome')}
                        </h2>
                        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                            A comprehensive digital platform for the Pakistani legal community - Case Management,
                            Legal Research, Professional Networking, and more.
                        </p>
                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={() => navigate('/register')}
                                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 font-medium text-lg shadow-lg"
                            >
                                Get Started
                            </button>
                            <button
                                onClick={() => navigate('/login')}
                                className="px-8 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 font-medium text-lg"
                            >
                                Sign In
                            </button>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20 bg-background">
                    <div className="container mx-auto px-4">
                        <h3 className="text-3xl font-bold text-center mb-12">Core Features</h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                {
                                    title: 'Case Management',
                                    description: 'Manage cases, documents, and order sheets with ease',
                                    icon: '📁',
                                },
                                {
                                    title: 'Legal Research',
                                    description: 'Access Pakistani Acts, case laws, and legal forms',
                                    icon: '📚',
                                },
                                {
                                    title: 'Professional Network',
                                    description: 'Connect with lawyers and law firms across Pakistan',
                                    icon: '🤝',
                                },
                                {
                                    title: 'Marketplace',
                                    description: 'Buy and sell legal books, robes, and equipment',
                                    icon: '🏪',
                                },
                                {
                                    title: 'Bar Chat Rooms',
                                    description: 'Secure chat rooms for each Bar Association',
                                    icon: '💬',
                                },
                                {
                                    title: 'Elections & Polling',
                                    description: 'Vote in Bar elections and view results',
                                    icon: '🗳️',
                                },
                            ].map((feature, index) => (
                                <div
                                    key={index}
                                    className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                                >
                                    <div className="text-4xl mb-4">{feature.icon}</div>
                                    <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                                    <p className="text-muted-foreground">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-muted py-8 mt-auto">
                <div className="container mx-auto px-4 text-center text-muted-foreground">
                    <p>&copy; 2024 Pakistan Legal Nexus. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
