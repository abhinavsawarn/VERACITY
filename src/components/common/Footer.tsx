import React from 'react';
import { ShieldCheck, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
    return (
        <footer className="border-t border-white/5 bg-gradient-to-b from-slate-900 via-slate-900 to-black pt-20 pb-10 mt-auto">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Area */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                                <ShieldCheck className="text-primary" size={24} />
                            </div>
                            <span className="font-bold text-xl tracking-tight">VERACITY</span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Truth, backed by intelligence. Explainable AI for verifying images, videos, and audio before sharing.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <SocialLink icon={Twitter} href="#" />
                            <SocialLink icon={Github} href="#" />
                            <SocialLink icon={Linkedin} href="#" />
                            <SocialLink icon={Mail} href="#" />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><FooterLink to="/">Home</FooterLink></li>
                            <li><FooterLink to="/#how-it-works">How It Works</FooterLink></li>
                            <li><FooterLink to="/#features">Features</FooterLink></li>
                            <li><Link to="/#extension" className="text-primary hover:text-primary/80 transition-colors">Browser Extension</Link></li>
                            <li><FooterLink to="/about">About Us</FooterLink></li>
                        </ul>
                    </div>

                    {/* Tools & Resources */}
                    <div>
                        <h4 className="font-semibold text-white mb-6">Resources</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><FooterLink to="/#verify">Verify Media</FooterLink></li>
                            <li><FooterLink to="/history">Analytics Dashboard</FooterLink></li>
                            <li><FooterLink to="#" onClick={() => window.dispatchEvent(new CustomEvent('openFeedback'))}>Submit Evidence</FooterLink></li>
                            <li><FooterLink to="/api-docs">API Documentation</FooterLink></li>
                            <li><FooterLink to="/trust">Trust & Transparency</FooterLink></li>
                        </ul>
                    </div>

                    {/* Extension CTA */}
                    <div className="space-y-6">
                        <h4 className="font-semibold text-white mb-2">Get the Extension</h4>
                        <p className="text-xs text-slate-500 mb-4">
                            Verify media directly on any webpage with our secure browser extension.
                        </p>
                        <div className="space-y-3">
                            <button className="w-full glass-button text-sm py-3 justify-center">
                                Add to Chrome
                            </button>
                            <button className="w-full glass-button text-sm py-3 justify-center opacity-75 hover:opacity-100">
                                Add to Edge / Brave
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 mt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-600">
                        <div className="flex flex-wrap justify-center gap-8">
                            <Link to="#" className="hover:text-slate-400 transition-colors">Privacy Policy</Link>
                            <Link to="#" className="hover:text-slate-400 transition-colors">Terms of Service</Link>
                            <Link to="#" className="hover:text-slate-400 transition-colors">Responsible Use</Link>
                        </div>
                        <div className="text-center md:text-right">
                            <p>&copy; {new Date().getFullYear()} Veracity. All rights reserved.</p>
                            <p className="mt-2 text-slate-700 max-w-md">
                                Disclaimer: Veracity provides AI-assisted analysis, not absolute truth. Users remain responsible for how content is interpreted or shared.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const FooterLink: React.FC<{ to: string; children: React.ReactNode; onClick?: () => void }> = ({ to, children, onClick }) => (
    <Link to={to} onClick={onClick} className="hover:text-white transition-colors">
        {children}
    </Link>
);

const SocialLink: React.FC<{ icon: any; href: string }> = ({ icon: Icon, href }) => (
    <a href={href} className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all">
        <Icon size={18} />
    </a>
);
