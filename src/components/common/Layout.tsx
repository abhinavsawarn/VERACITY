import React from 'react';
import { ShieldCheck, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from './Footer';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow relative z-10">
                {children}
            </main>
            <Footer />
        </div>
    );
};

const Header = () => {
    const [user, setUser] = React.useState<any>(null);

    React.useEffect(() => {
        const checkUser = () => {
            const stored = localStorage.getItem('veracity_user');
            if (stored) setUser(JSON.parse(stored));
            else setUser(null);
        };
        checkUser();

        window.addEventListener('storage', checkUser);
        return () => window.removeEventListener('storage', checkUser);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('veracity_user');
        setUser(null);
        window.location.reload();
    };

    const handleInstallExtension = () => {
        alert("The Veracity Browser Extension is coming soon to the Chrome Web Store! \n\nCheck back later for the download link.");
    };

    return (
        <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-900/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <ShieldCheck className="text-primary" size={24} />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-white">VERACITY</span>
                </Link>


                <nav className="hidden md:flex items-center gap-8">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/how-it-works">How It Works</NavLink>
                    <NavLink to="/history">History</NavLink>
                    <NavLink to="/about">About Engine</NavLink>
                </nav>

                <div className="flex items-center gap-4">
                    {/* Theme Toggle Removed */}

                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-slate-300">Hello, {user.name}</span>
                            <button onClick={handleLogout} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/signin"
                            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
                        >
                            Sign In
                        </Link>
                    )}
                    <button
                        className="glass-button text-sm py-2 px-4"
                        onClick={handleInstallExtension}
                        title="Install the VERACITY browser extension"
                    >
                        Install Extension
                    </button>
                    <button className="md:hidden p-2"><Menu size={24} /></button>
                </div>
            </div>
        </header>
    );
};

const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
    <Link to={to} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
        {children}
    </Link>
);
