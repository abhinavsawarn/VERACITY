import { Layout } from '../components/common/Layout';
import { Upload, Shield, FileText, BarChart3, Camera, Video, Mic, AlertTriangle, Download, Share2 } from 'lucide-react';

export const HowItWorksPage = () => {
    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
                {/* Animated Grid Background */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0" style={{
                        backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
                        backgroundSize: '50px 50px',
                        animation: 'gridMove 20s linear infinite'
                    }}></div>
                </div>

                <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-black gradient-text mb-6">
                        How Veracity Works
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-300 mb-12">
                        A clear, transparent process to verify media and stop misinformation.
                    </p>

                    {/* Flow Diagram */}
                    <div className="flex items-center justify-center gap-4 flex-wrap animate-fade-in">
                        <FlowStep icon={Upload} label="Upload" />
                        <FlowArrow />
                        <FlowStep icon={Shield} label="Analyze" />
                        <FlowArrow />
                        <FlowStep icon={FileText} label="Verify" />
                        <FlowArrow />
                        <FlowStep icon={BarChart3} label="Report" />
                    </div>
                </div>
            </section>

            {/* Step-by-Step Flow */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto space-y-8">

                    {/* Step 1 */}
                    <StepCard
                        number="1"
                        title="Capture or Upload Media"
                        color="emerald"
                        icon={<Upload className="w-8 h-8" />}
                        delay="stagger-1"
                    >
                        <div className="space-y-4">
                            <p className="text-slate-300 text-lg">
                                Upload an image, video, or audio — or verify media directly from the web using the Veracity browser extension.
                            </p>

                            <div className="flex gap-3 flex-wrap">
                                <MediaBadge icon={<Camera size={16} />} label="Images" color="blue" />
                                <MediaBadge icon={<Video size={16} />} label="Videos" color="cyan" />
                                <MediaBadge icon={<Mic size={16} />} label="Audio" color="purple" />
                            </div>

                            <div className="mt-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
                                <p className="text-sm text-slate-400">
                                    <span className="font-semibold text-emerald-400">Supported formats:</span> JPG, PNG, GIF, MP4, MOV, MP3, WAV, and more
                                </p>
                            </div>
                        </div>
                    </StepCard>

                    {/* Step 2 */}
                    <StepCard
                        number="2"
                        title="Media Authenticity Analysis"
                        color="blue"
                        icon={<Shield className="w-8 h-8" />}
                        delay="stagger-2"
                    >
                        <div className="space-y-4">
                            <p className="text-slate-300 text-lg mb-4">
                                We analyze the media itself — not opinions.
                            </p>

                            <div className="grid md:grid-cols-2 gap-3">
                                <AnalysisPoint text="Metadata inspection" />
                                <AnalysisPoint text="AI & deepfake detection" />
                                <AnalysisPoint text="Frame and audio consistency" />
                                <AnalysisPoint text="Compression & artifact analysis" />
                            </div>

                            <div className="mt-4 p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                                <p className="text-sm text-blue-300 font-medium">
                                    ✓ We analyze the media itself — not opinions.
                                </p>
                            </div>
                        </div>
                    </StepCard>

                    {/* Step 3 */}
                    <StepCard
                        number="3"
                        title="Content Accuracy Verification"
                        color="amber"
                        icon={<FileText className="w-8 h-8" />}
                        delay="stagger-3"
                    >
                        <div className="space-y-4">
                            <div className="space-y-3">
                                <div>
                                    <h4 className="text-white font-semibold mb-2">Extracts all claims from:</h4>
                                    <div className="grid md:grid-cols-3 gap-2">
                                        <ClaimSource text="Speech" />
                                        <ClaimSource text="On-screen text" />
                                        <ClaimSource text="Visual cues" />
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-white font-semibold mb-2">Verifies claims using:</h4>
                                    <div className="grid md:grid-cols-2 gap-2">
                                        <ClaimSource text="Public facts" />
                                        <ClaimSource text="Timelines" />
                                        <ClaimSource text="Known events" />
                                        <ClaimSource text="Logical constraints" />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 p-4 bg-amber-500/10 rounded-lg border border-amber-500/30 flex items-start gap-3">
                                <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                                <p className="text-sm text-amber-300 font-medium">
                                    Media can be real, but the content can still be false.
                                </p>
                            </div>
                        </div>
                    </StepCard>

                    {/* Step 4 */}
                    <StepCard
                        number="4"
                        title="Explainable Verdict"
                        color="rose"
                        icon={<BarChart3 className="w-8 h-8" />}
                        delay="stagger-4"
                    >
                        <div className="space-y-4">
                            <p className="text-slate-300 text-lg mb-4">
                                Get a comprehensive report with clear explanations — no technical jargon.
                            </p>

                            <div className="space-y-2">
                                <ReportItem text="Authenticity score (0–100%)" />
                                <ReportItem text="Risk level (Low / Medium / High)" />
                                <ReportItem text="Media manipulation findings" />
                                <ReportItem text="Claim-by-claim accuracy check" />
                                <ReportItem text="Clear explanations" />
                            </div>

                            <div className="flex gap-3 mt-6">
                                <button className="glass-button primary flex items-center gap-2">
                                    <Download size={18} />
                                    Download Report
                                </button>
                                <button className="glass-button flex items-center gap-2">
                                    <Share2 size={18} />
                                    Share Responsibly
                                </button>
                            </div>
                        </div>
                    </StepCard>

                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4">
                <div className="max-w-3xl mx-auto text-center glass-panel p-12 animate-fade-in-scale">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
                        Ready to Verify?
                    </h2>
                    <p className="text-xl text-slate-300 mb-8">
                        Start analyzing media in seconds with our powerful verification engine.
                    </p>
                    <button
                        className="glass-button primary text-lg px-8 py-4"
                        onClick={() => window.location.href = '/'}
                    >
                        Try Veracity Now
                    </button>
                </div>
            </section>
        </Layout>
    );
};

// Helper Components
const FlowStep = ({ icon: Icon, label }: { icon: any; label: string }) => (
    <div className="flex flex-col items-center gap-2 animate-float">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center">
            <Icon className="w-8 h-8 text-blue-400" />
        </div>
        <span className="text-sm font-semibold text-slate-300">{label}</span>
    </div>
);

const FlowArrow = () => (
    <div className="hidden md:block text-blue-400/50 text-2xl">→</div>
);

interface StepCardProps {
    number: string;
    title: string;
    color: 'emerald' | 'blue' | 'amber' | 'rose';
    icon: React.ReactNode;
    children: React.ReactNode;
    delay: string;
}

const StepCard = ({ number, title, color, icon, children, delay }: StepCardProps) => {
    const colorClasses = {
        emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30',
        blue: 'from-blue-500/20 to-blue-500/5 border-blue-500/30',
        amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30',
        rose: 'from-rose-500/20 to-rose-500/5 border-rose-500/30'
    };

    const numberColors = {
        emerald: 'text-emerald-400',
        blue: 'text-blue-400',
        amber: 'text-amber-400',
        rose: 'text-rose-400'
    };

    return (
        <div className={`glass-panel p-8 md:p-10 animate-slide-in-left ${delay} relative overflow-hidden`}>
            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${colorClasses[color]} rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-30`}></div>

            <div className="relative z-10">
                <div className="flex items-start gap-6 mb-6">
                    <div className={`text-6xl font-black ${numberColors[color]} opacity-20`}>
                        {number}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClasses[color]} border`}>
                                {icon}
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold text-white">
                                {title}
                            </h3>
                        </div>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};

const MediaBadge = ({ icon, label, color }: { icon: React.ReactNode; label: string; color: string }) => {
    const colors: Record<string, string> = {
        blue: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
        cyan: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
        purple: 'bg-purple-500/10 border-purple-500/30 text-purple-400'
    };

    return (
        <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border ${colors[color]} font-medium`}>
            {icon}
            {label}
        </span>
    );
};

const AnalysisPoint = ({ text }: { text: string }) => (
    <div className="flex items-center gap-2 text-slate-300">
        <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
        <span>{text}</span>
    </div>
);

const ClaimSource = ({ text }: { text: string }) => (
    <div className="px-3 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50 text-sm text-slate-300">
        {text}
    </div>
);

const ReportItem = ({ text }: { text: string }) => (
    <div className="flex items-center gap-3 text-slate-300">
        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-rose-400 to-pink-400"></div>
        <span>{text}</span>
    </div>
);
