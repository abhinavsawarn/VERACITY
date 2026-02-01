import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Mail, Lock, User } from 'lucide-react';

export const SignUpPage: React.FC = () => {
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate registration
        localStorage.setItem('veracity_user', JSON.stringify({ name: 'New User', email: 'user@example.com' }));
        window.dispatchEvent(new Event('storage')); // Force update
        navigate('/');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 relative overflow-hidden px-4">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 p-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 p-64 bg-accent/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="w-full max-w-md animate-fade-in">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center gap-2 group mb-6">
                        <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                            <ShieldCheck className="text-primary" size={28} />
                        </div>
                        <span className="font-bold text-2xl tracking-tight text-white">VERACITY</span>
                    </Link>

                    <h1 className="text-3xl font-bold text-white mb-2">Create account</h1>
                    <p className="text-slate-400">Verify media, save reports, and access history.</p>
                </div>

                <div className="glass-panel p-8">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="text"
                                    className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Email address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="email"
                                    className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                                    placeholder="name@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="password"
                                    className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2">
                            Create Account <ArrowRight size={18} />
                        </button>
                    </form>

                    <div className="relative my-6">
                        {/* Separator removed */}
                    </div>

                    {/* Google Button Removed */}

                    <p className="mt-6 text-center text-sm text-slate-400">
                        By creating an account, you agree to Veracity's <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>.
                    </p>
                    <p className="mt-4 text-center text-sm text-slate-400">
                        Already have an account? <Link to="/signin" className="text-primary hover:text-primary/80 font-medium">Sign in</Link>
                    </p>

                    <div className="mt-8 text-center">
                        <Link to="/" className="text-slate-500 hover:text-slate-300 text-sm font-medium transition-colors flex items-center justify-center gap-1">
                            ← Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
