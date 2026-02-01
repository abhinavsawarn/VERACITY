import {
    Zap, Layers, Lock, Code, BookOpen, Users,
    FileDown, Chrome, BarChart3
} from 'lucide-react';

export const FeatureHighlights = () => {
    const features = [
        {
            icon: <Zap className="w-6 h-6" />,
            title: "Real-Time Analysis",
            description: "Get results in seconds, not hours. Our AI processes media instantly while maintaining accuracy.",
            color: "from-amber-500/20 to-amber-500/5 border-amber-500/30",
            iconColor: "text-amber-400",
            iconBg: "bg-amber-500/10"
        },
        {
            icon: <Layers className="w-6 h-6" />,
            title: "Multi-Format Support",
            description: "Analyze images, videos, and audio files. Support for all major formats and resolutions.",
            color: "from-blue-500/20 to-blue-500/5 border-blue-500/30",
            iconColor: "text-blue-400",
            iconBg: "bg-blue-500/10"
        },
        {
            icon: <Lock className="w-6 h-6" />,
            title: "Privacy First",
            description: "Your content is encrypted and never shared. Analysis happens securely on our servers.",
            color: "from-slate-500/20 to-slate-500/5 border-slate-500/30",
            iconColor: "text-slate-400",
            iconBg: "bg-slate-500/10"
        },
        {
            icon: <Code className="w-6 h-6" />,
            title: "API Access",
            description: "Integrate Veracity into your platform with our comprehensive RESTful API.",
            color: "from-purple-500/20 to-purple-500/5 border-purple-500/30",
            iconColor: "text-purple-400",
            iconBg: "bg-purple-500/10"
        },
        {
            icon: <BookOpen className="w-6 h-6" />,
            title: "Evidence Library",
            description: "Save analyses, build case files, and track verification history over time.",
            color: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30",
            iconColor: "text-emerald-400",
            iconBg: "bg-emerald-500/10"
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "Team Collaboration",
            description: "Share findings, add notes, and collaborate on verification projects with your team.",
            color: "from-rose-500/20 to-rose-500/5 border-rose-500/30",
            iconColor: "text-rose-400",
            iconBg: "bg-rose-500/10"
        },
        {
            icon: <FileDown className="w-6 h-6" />,
            title: "Export Reports",
            description: "Download detailed verification reports in PDF, JSON, or CSV formats for your records.",
            color: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30",
            iconColor: "text-cyan-400",
            iconBg: "bg-cyan-500/10"
        },
        {
            icon: <Chrome className="w-6 h-6" />,
            title: "Browser Extension",
            description: "Verify media anywhere on the web with our Chrome, Edge, and Brave extensions.",
            color: "from-indigo-500/20 to-indigo-500/5 border-indigo-500/30",
            iconColor: "text-indigo-400",
            iconBg: "bg-indigo-500/10"
        },
        {
            icon: <BarChart3 className="w-6 h-6" />,
            title: "Analytics Dashboard",
            description: "Track verification trends, analyze patterns, and gain insights into misinformation.",
            color: "from-orange-500/20 to-orange-500/5 border-orange-500/30",
            iconColor: "text-orange-400",
            iconBg: "bg-orange-500/10"
        }
    ];

    return (
        <section className="py-24 px-4 bg-gradient-to-b from-transparent to-slate-900/30">
            <div className="max-w-7xl mx-auto">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black gradient-text mb-4">
                        Powerful Features for Every Need
                    </h2>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        Everything you need to verify media authenticity and combat misinformation
                    </p>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative"
                        >
                            {/* Glow Effect */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300`}></div>

                            {/* Card */}
                            <div className="relative glass-panel p-6 hover:scale-[1.02] transition-all duration-300 h-full">
                                {/* Icon */}
                                <div className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center mb-4`}>
                                    <span className={feature.iconColor}>{feature.icon}</span>
                                </div>

                                {/* Content */}
                                <h3 className="text-lg font-bold text-white mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
