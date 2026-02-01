import { Upload, Shield, FileText, BarChart3, Zap, CheckCircle2, TrendingUp } from 'lucide-react';

export const HowItWorksSection = () => {
    return (
        <section id="how-it-works" className="py-24 px-4 border-t border-white/5 mt-20 relative overflow-hidden">
            {/* Background Gradient Orbs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto relative z-10">

                {/* Title Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                        <Zap className="w-4 h-4 text-blue-400" />
                        <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider">How It Works</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black gradient-text mb-6">
                        Verify in Four Simple Steps
                    </h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Our AI-powered engine analyzes media in seconds with industry-leading accuracy
                    </p>
                </div>

                {/* Step Boxes - Enhanced */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">

                    {/* Step 1 */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-emerald-500/0 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
                        <div className="relative glass-panel p-8 hover:scale-105 transition-all duration-300 animate-fade-in-scale stagger-1 h-full">
                            <div className="flex flex-col items-center text-center space-y-5">
                                {/* Icon */}
                                <div className="relative">
                                    <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl"></div>
                                    <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500/30 to-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                                        <Upload className="w-10 h-10 text-emerald-400" strokeWidth={2.5} />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                            <span className="text-sm font-black text-emerald-400">1</span>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-white">Upload</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Drop any image, video, or audio file for instant AI-powered verification
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-blue-500/0 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
                        <div className="relative glass-panel p-8 hover:scale-105 transition-all duration-300 animate-fade-in-scale stagger-2 h-full">
                            <div className="flex flex-col items-center text-center space-y-5">
                                {/* Icon */}
                                <div className="relative">
                                    <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl"></div>
                                    <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/30 to-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                                        <Shield className="w-10 h-10 text-blue-400" strokeWidth={2.5} />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                                            <span className="text-sm font-black text-blue-400">2</span>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-white">Analyze</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Advanced AI scans for deepfakes, edits, and metadata tampering
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-amber-500/0 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
                        <div className="relative glass-panel p-8 hover:scale-105 transition-all duration-300 animate-fade-in-scale stagger-3 h-full">
                            <div className="flex flex-col items-center text-center space-y-5">
                                {/* Icon */}
                                <div className="relative">
                                    <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl"></div>
                                    <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500/30 to-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                                        <FileText className="w-10 h-10 text-amber-400" strokeWidth={2.5} />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                                            <span className="text-sm font-black text-amber-400">3</span>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-white">Verify</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Cross-reference claims with public records and fact databases
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-rose-500/0 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
                        <div className="relative glass-panel p-8 hover:scale-105 transition-all duration-300 animate-fade-in-scale stagger-4 h-full">
                            <div className="flex flex-col items-center text-center space-y-5">
                                {/* Icon */}
                                <div className="relative">
                                    <div className="absolute inset-0 bg-rose-500/20 rounded-full blur-xl"></div>
                                    <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-rose-500/30 to-rose-500/10 border border-rose-500/30 flex items-center justify-center">
                                        <BarChart3 className="w-10 h-10 text-rose-400" strokeWidth={2.5} />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center">
                                            <span className="text-sm font-black text-rose-400">4</span>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-white">Report</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Receive detailed insights with confidence scores and evidence
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Enhanced Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Stat 1 */}
                    <div className="glass-panel p-6 text-center group hover:scale-105 transition-all duration-300">
                        <div className="flex flex-col items-center space-y-3">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-2">
                                <Zap className="w-6 h-6 text-blue-400" />
                            </div>
                            <div className="text-5xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                3s
                            </div>
                            <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                                Average Analysis Time
                            </div>
                        </div>
                    </div>

                    {/* Stat 2 */}
                    <div className="glass-panel p-6 text-center group hover:scale-105 transition-all duration-300">
                        <div className="flex flex-col items-center space-y-3">
                            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-2">
                                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                            </div>
                            <div className="text-5xl font-black bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                                95%+
                            </div>
                            <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                                Accuracy Rate
                            </div>
                        </div>
                    </div>

                    {/* Stat 3 */}
                    <div className="glass-panel p-6 text-center group hover:scale-105 transition-all duration-300">
                        <div className="flex flex-col items-center space-y-3">
                            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-2">
                                <TrendingUp className="w-6 h-6 text-cyan-400" />
                            </div>
                            <div className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                All
                            </div>
                            <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                                Media Formats
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};
