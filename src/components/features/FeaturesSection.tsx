import React from 'react';
import { ShieldCheck, Zap, Activity, Globe, Lock, Code, Database, Users, Download, Chrome } from 'lucide-react';


export const FeaturesSection = () => {
    return (
        <section id="features" className="py-24 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-1/4 left-0 p-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2"></div>
                <div className="absolute bottom-1/4 right-0 p-64 bg-purple-500/5 rounded-full blur-3xl translate-x-1/2"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Trusted By Section */}
                <div className="mb-24 text-center">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Trusted Across Industries</h3>
                    <p className="text-slate-400 mb-12">From journalism to legal proceedings—Veracity supports informed decisions</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        <IndustryCard
                            icon={<Globe className="text-blue-400" />}
                            title="Journalism & Media"
                            description="Verify sources, fact-check claims, and maintain editorial integrity."
                            points={['Authenticate user-submitted content', 'Cross-verify claims in breaking news', 'Build transparent fact-checking reports']}
                            color="blue"
                        />
                        <IndustryCard
                            icon={<Activity className="text-amber-400" />}
                            title="Legal & Compliance"
                            description="Examine evidence, authenticate documentation, and support litigation."
                            points={['Verify authenticity of digital evidence', 'Generate detailed forensic reports', 'Support compliance investigations']}
                            color="amber"
                        />
                        <IndustryCard
                            icon={<Users className="text-emerald-400" />}
                            title="Education & Research"
                            description="Teach media literacy and conduct academic verification studies."
                            points={['Demonstrate verification techniques', 'Conduct research on misinformation', 'Analyze manipulation patterns']}
                            color="emerald"
                        />
                        <IndustryCard
                            icon={<ShieldCheck className="text-purple-400" />}
                            title="Corporate & Enterprise"
                            description="Protect brand reputation and verify business intelligence."
                            points={['Monitor and verify content about brands', 'Authenticate vendor documentation', 'Support internal investigations']}
                            color="purple"
                        />
                    </div>
                </div>

                {/* Features Grid */}
                <div className="mb-24">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-white mb-4">Everything you need to verify</h2>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                            A comprehensive suite of tools designed for accuracy, speed, and privacy.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <FeatureCard
                            icon={<Zap />}
                            title="Real-Time Analysis"
                            description="Get results in seconds, not hours. Our AI processes media instantly while maintaining accuracy."
                        />
                        <FeatureCard
                            icon={<Activity />}
                            title="Multi-Format Support"
                            description="Analyze images, videos, and audio files. Support for all major formats and resolutions."
                        />
                        <FeatureCard
                            icon={<Lock />}
                            title="Privacy First"
                            description="Your content is encrypted and never shared. Analysis happens securely on our servers."
                        />
                        <FeatureCard
                            icon={<Code />}
                            title="API Access"
                            description="Integrate Veracity into your platform with our comprehensive RESTful API."
                        />
                        <FeatureCard
                            icon={<Database />}
                            title="Evidence Library"
                            description="Save analyses, build case files, and track verification history over time."
                        />
                        <FeatureCard
                            icon={<Users />}
                            title="Team Collaboration"
                            description="Share findings, add notes, and collaborate on verification projects with your team."
                        />
                        <FeatureCard
                            icon={<Download />}
                            title="Export Reports"
                            description="Download detailed PDF reports with full analysis, evidence, and confidence scores."
                        />
                        <FeatureCard
                            icon={<Chrome />}
                            title="Browser Extension"
                            description="Verify content directly from social media and news sites with one click."
                        />

                    </div>
                </div>

                {/* Extension Spotlight */}
                <div id="extension" className="glass-panel p-8 md:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-32 bg-primary/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

                    <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                        <div className="flex-1 space-y-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                                <Chrome size={14} /> Coming Soon
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                                Verify media anywhere on the web
                            </h2>
                            <p className="text-lg text-slate-300 leading-relaxed">
                                The Veracity Browser Extension brings our powerful engine directly to your browsing experience.
                                Instantly verify images and claims on social media, news sites, and video platforms without leaving the page.
                            </p>

                            <ul className="space-y-4 text-slate-300">
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 p-1 bg-green-500/10 rounded text-green-400"><ShieldCheck size={16} /></div>
                                    <div>
                                        <strong className="text-white block">Two-Track Analysis</strong>
                                        Simultaneously checks for media manipulation and content factual accuracy.
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 p-1 bg-blue-500/10 rounded text-blue-400"><Zap size={16} /></div>
                                    <div>
                                        <strong className="text-white block">Instant Verification</strong>
                                        One-click analysis of images, tweets, and videos directly in your feed.
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 p-1 bg-purple-500/10 rounded text-purple-400"><Lock size={16} /></div>
                                    <div>
                                        <strong className="text-white block">Privacy Sensitive</strong>
                                        User-triggered only. No background tracking or automatic scanning.
                                    </div>
                                </li>
                            </ul>

                            <div className="pt-4">
                                <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 border border-white/5 cursor-not-allowed opacity-75">
                                    <Chrome size={20} /> Add to Chrome (Waitlist)
                                </button>
                            </div>
                        </div>

                        {/* Visual representation of extension */}
                        <div className="flex-1 w-full max-w-sm">
                            <div className="bg-[#0f1115] border border-white/10 rounded-xl shadow-2xl p-6 relative">
                                <div className="absolute -right-2 -top-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center animate-pulse shadow-lg shadow-primary/50">
                                    <ShieldCheck size={16} className="text-white" />
                                </div>
                                <div className="space-y-4">
                                    <div className="h-4 w-3/4 bg-slate-800 rounded"></div>
                                    <div className="space-y-2">
                                        <div className="h-32 w-full bg-slate-800 rounded-lg relative overflow-hidden group">
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => {
                                                        const el = document.getElementById('verify');
                                                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                                                    }}
                                                    className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg transform scale-95 group-hover:scale-100 transition-transform hover:bg-primary/90"
                                                >
                                                    Verify Media
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="h-4 w-full bg-slate-800 rounded"></div>
                                    <div className="h-4 w-5/6 bg-slate-800 rounded"></div>
                                </div>
                                {/* Floating Result Card Simulation */}
                                <div className="absolute -bottom-6 -left-6 w-64 bg-slate-900 border border-emerald-500/30 rounded-lg shadow-xl p-4 animate-fade-in-up">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 bg-emerald-500/10 rounded text-emerald-500">
                                            <ShieldCheck size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-sm">Likely Authentic</h4>
                                            <p className="text-xs text-slate-400 mt-1">No manipulation detected. Content aligns with known sources.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-primary/20 hover:bg-slate-900/60 transition-all hover:-translate-y-1 group">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
            {/* Direct render if it's a valid element, or just render the node */}
            <div className="w-6 h-6 flex items-center justify-center [&>svg]:w-6 [&>svg]:h-6">
                {icon}
            </div>
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
    </div>
);

const IndustryCard = ({ icon, title, description, points, color }: { icon: React.ReactNode, title: string, description: string, points: string[], color: string }) => {
    // Removed unused colorClasses

    return (
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all text-left">
            <div className="flex items-start gap-4 mb-4">
                <div className={`p-3 rounded-lg ${color === 'blue' ? 'bg-blue-500/10 text-blue-400' : color === 'amber' ? 'bg-amber-500/10 text-amber-400' : color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-purple-500/10 text-purple-400'}`}>
                    <div className="w-6 h-6 flex items-center justify-center [&>svg]:w-6 [&>svg]:h-6">
                        {icon}
                    </div>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                </div>
            </div>
            <p className="text-slate-300 mb-6 text-sm">{description}</p>
            <ul className="space-y-2">
                {points.map((point, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-slate-400">
                        <div className={`w-1.5 h-1.5 rounded-full ${color === 'blue' ? 'bg-blue-400' : color === 'amber' ? 'bg-amber-400' : color === 'emerald' ? 'bg-emerald-400' : 'bg-purple-400'}`}></div>
                        {point}
                    </li>
                ))}
            </ul>
        </div>
    );
};
