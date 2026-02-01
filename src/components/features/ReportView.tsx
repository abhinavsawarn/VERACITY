import React, { useRef, useState } from 'react';
import type { AnalysisReport, AuthenticityVerdict, FactCheckVerdict, RiskLevel } from '../../types';
import { FeedbackModal } from '../common/FeedbackModal';
import {
    CheckCircle, AlertTriangle, AlertOctagon, HelpCircle,
    Download, Share2, Shield, FileText, MessageSquare, RefreshCw,
    Clock, Smartphone, ArrowRight, Loader2
} from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface ReportViewProps {
    report: AnalysisReport;
    mediaPreview?: string;
    onAnalyzeNew?: () => void;
}

export const ReportView: React.FC<ReportViewProps> = ({ report, mediaPreview, onAnalyzeNew }) => {
    const [showFeedback, setShowFeedback] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const reportRef = useRef<HTMLDivElement>(null);

    const handleDownload = async () => {
        if (!reportRef.current) return;

        try {
            setIsDownloading(true);
            const canvas = await html2canvas(reportRef.current, {
                scale: 3, // Higher resolution for crisp text
                useCORS: true,
                backgroundColor: '#020617', // Force solid Slate-950 background
                logging: false,
                onclone: (document) => {
                    // Optional: Make adjustments to the cloned document before capture
                    // e.g., enforce text colors if needed
                }
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const imgWidth = 210;
            const pageHeight = 297;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            pdf.save(`Veracity_Report_${report.id.substring(0, 8)}.pdf`);
        } catch (error) {
            console.error("PDF Generation failed:", error);
            alert("Failed to generate PDF. Please try again.");
        } finally {
            setIsDownloading(false);
        }
    };

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        alert("Report link copied to clipboard!");
    };

    return (
        <div className="w-full max-w-5xl mx-auto mt-8 animate-fade-in space-y-8 pb-20" ref={reportRef}>

            {/* 1. Header & Quick Actions */}
            <div className="glass-panel p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="px-2 py-0.5 rounded text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wider">
                            ID: {report.id.substring(0, 8)}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Clock size={12} /> {new Date(report.timestamp).toLocaleString()}
                        </span>
                    </div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        {report.fileName}
                        <span className="text-sm font-normal text-slate-500 bg-slate-800 px-2 py-1 rounded-md border border-slate-700 uppercase">
                            {report.mediaType}
                        </span>
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Source: <span className="text-slate-300">{report.analysisSource}</span>
                    </p>
                </div>

                <div className="flex flex-wrap gap-2" data-html2canvas-ignore>
                    <button
                        onClick={handleDownload}
                        disabled={isDownloading}
                        className="glass-button text-xs py-2 px-3 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isDownloading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                        {isDownloading ? 'Generating...' : 'Download PDF'}
                    </button>
                    <button onClick={handleShare} className="glass-button text-xs py-2 px-3 flex items-center gap-2">
                        <Share2 size={14} /> Share
                    </button>
                    <button onClick={() => setShowFeedback(true)} className="glass-button text-xs py-2 px-3 flex items-center gap-2">
                        <MessageSquare size={14} /> Feedback
                    </button>
                    {onAnalyzeNew && (
                        <button onClick={onAnalyzeNew} className="glass-button text-xs py-2 px-3 flex items-center gap-2 border-primary/30 text-primary hover:bg-primary/10">
                            <RefreshCw size={14} /> New Analysis
                        </button>
                    )}
                </div>
            </div>

            {/* Print Only Header - Removed as we now screen capture */}

            {/* Media Preview Section */}
            {mediaPreview && (
                <div className="w-full bg-black/50 rounded-xl overflow-hidden border border-white/5 flex justify-center items-center max-h-[500px] mb-8 group relative">
                    {report.mediaType === 'image' && (
                        <img src={mediaPreview} alt="Analyzed Media" className="max-w-full max-h-[500px] object-contain" />
                    )}
                    {report.mediaType === 'video' && (
                        <video src={mediaPreview} controls className="max-w-full max-h-[500px]" />
                    )}
                    {report.mediaType === 'audio' && (
                        <audio src={mediaPreview} controls className="w-full max-w-md p-8" />
                    )}
                    <div className="absolute top-4 right-4 bg-black/70 px-3 py-1 rounded-full text-xs text-white/80 pointer-events-none">
                        Analyzed Source Media
                    </div>
                </div>
            )}

            {/* 2. Content Summary */}
            <section className="bg-slate-900/50 border border-white/5 rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <FileText size={16} /> Content Summary
                </h3>
                <p className="text-lg text-slate-200 leading-relaxed font-light">
                    "{report.contentSummary}"
                </p>
            </section>

            {/* 3. Overall Assessment Cards */}
            <section className="grid md:grid-cols-3 gap-6">

                {/* Authenticity Verdict */}
                <div className="glass-panel p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-24 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                    <h4 className="text-xs uppercase tracking-wider text-slate-400 mb-4">Authenticity</h4>
                    <VerdictBadge verdict={report.authenticity.verdict} />
                    <div className="mt-4">
                        <div className="text-3xl font-bold text-white mb-1">{report.authenticity.confidence}%</div>
                        <div className="text-xs text-slate-500">Confidence Score</div>
                    </div>
                </div>

                {/* Risk Level */}
                <div className="glass-panel p-6 relative overflow-hidden">
                    <div className={`absolute top-0 right-0 p-24 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 ${getRiskColor(report.authenticity.riskLevel)} opacity-10`}></div>
                    <h4 className="text-xs uppercase tracking-wider text-slate-400 mb-4">Risk Level</h4>
                    <div className={`text-2xl font-bold flex items-center gap-2 ${getRiskColor(report.authenticity.riskLevel)}`}>
                        <AlertTriangle size={24} />
                        {report.authenticity.riskLevel} Risk
                    </div>
                    <p className="text-xs text-slate-500 mt-2">Based on manipulation traces.</p>
                </div>

                {/* Accuracy Snapshot */}
                <div className="glass-panel p-6">
                    <h4 className="text-xs uppercase tracking-wider text-slate-400 mb-4">Content Claims</h4>
                    <div className="space-y-3">
                        {report.claims.map(c => (
                            <div key={c.id} className="flex items-center justify-between text-sm">
                                <span className="text-slate-300 truncate max-w-[140px]">{c.claim}</span>
                                <FactVerdictBadge verdict={c.verdict} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="flex items-center gap-3 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-200 text-sm">
                <AlertTriangle size={18} />
                <span><strong>Note:</strong> This is an AI-assisted analysis. Results are probabilistic and should not be taken as absolute truth.</span>
            </div>

            {/* 4. Two-Track Analysis Details */}
            <div className="grid lg:grid-cols-2 gap-8">

                {/* Track A: Media Authenticity */}
                <section className="space-y-4">
                    <header className="flex items-center gap-3 border-b border-white/10 pb-4">
                        <div className="p-2 bg-blue-500/20 rounded-lg text-blue-500"><Shield size={20} /></div>
                        <div>
                            <h3 className="text-lg font-bold text-white">Media Authenticity</h3>
                            <p className="text-xs text-slate-400">Technical forensics & metadata analysis</p>
                        </div>
                    </header>
                    <div className="bg-slate-900/40 rounded-xl p-1 border border-white/5">
                        {report.authenticity.details.map((detail, idx) => (
                            <div key={idx} className="p-3 flex items-start gap-3 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors rounded-lg">
                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                                <span className="text-sm text-slate-300 leading-relaxed">{detail}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Track B: Content Accuracy */}
                <section className="space-y-4">
                    <header className="flex items-center gap-3 border-b border-white/10 pb-4">
                        <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-500"><FileText size={20} /></div>
                        <div>
                            <h3 className="text-lg font-bold text-white">Content Accuracy</h3>
                            <p className="text-xs text-slate-400">Fact-checking & logic verification</p>
                        </div>
                    </header>

                    {/* Overall Content Status */}
                    <div className={`p-4 rounded-xl border ${report.contentAccuracy?.overall_status === 'Accurate' ? 'bg-emerald-500/10 border-emerald-500/20' :
                        report.contentAccuracy?.overall_status === 'Partially Misleading' ? 'bg-amber-500/10 border-amber-500/20' :
                            'bg-rose-500/10 border-rose-500/20'
                        }`}>
                        <div className="flex items-center gap-2 mb-2">
                            {report.contentAccuracy?.overall_status === 'Accurate' ? <CheckCircle size={18} className="text-emerald-400" /> :
                                report.contentAccuracy?.overall_status === 'Partially Misleading' ? <AlertTriangle size={18} className="text-amber-400" /> :
                                    <AlertOctagon size={18} className="text-rose-400" />
                            }
                            <span className={`font-bold ${report.contentAccuracy?.overall_status === 'Accurate' ? 'text-emerald-400' :
                                report.contentAccuracy?.overall_status === 'Partially Misleading' ? 'text-amber-400' :
                                    'text-rose-400'
                                }`}>
                                {report.contentAccuracy?.overall_status}
                            </span>
                        </div>
                        <p className="text-sm text-slate-300">
                            {report.contentAccuracy?.reason}
                        </p>
                    </div>

                    <div className="space-y-4">
                        {report.claims.map((claim) => (
                            <div key={claim.id} className="bg-slate-900/40 border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors">
                                <div className="flex justify-between items-start gap-4 mb-3">
                                    <h5 className="font-semibold text-white text-sm">{claim.claim}</h5>
                                    <FactVerdictBadge verdict={claim.verdict} />
                                </div>
                                <p className="text-sm text-slate-400 leading-relaxed mb-3">
                                    {claim.explanation}
                                </p>
                                <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-slate-600" style={{ width: `${claim.confidence}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* 5. Detailed Evidence & Proof */}
            <section className="space-y-6 pt-8 border-t border-white/10">
                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                    <Smartphone size={24} className="text-blue-400" />
                    Evidence & Proof
                </h3>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Signals & Inconsistencies */}
                    <div className="space-y-6">
                        <div className="bg-slate-900/40 rounded-xl p-5 border border-white/5">
                            <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                                <AlertOctagon size={16} className="text-rose-400" /> Detected Signals
                            </h4>
                            <ul className="space-y-3">
                                {report.evidenceAndProof?.signals.map((signal, i) => (
                                    <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500/50 mt-1.5 shrink-0"></span>
                                        {signal}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-slate-900/40 rounded-xl p-5 border border-white/5">
                            <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                                <AlertTriangle size={16} className="text-amber-400" /> Observable Inconsistencies
                            </h4>
                            <ul className="space-y-3">
                                {report.evidenceAndProof?.inconsistencies.map((item, i) => (
                                    <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500/50 mt-1.5 shrink-0"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Methods, References & Limitations */}
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                                <CheckCircle size={16} className="text-emerald-400" /> Verification Methods
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {report.evidenceAndProof?.methods.map((method, i) => (
                                    <span key={i} className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-xs text-emerald-400">
                                        {method}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                                <Share2 size={16} className="text-blue-400" /> References
                            </h4>
                            <ul className="space-y-2">
                                {report.evidenceAndProof?.references.map((ref, i) => (
                                    <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                                        <ArrowRight size={14} className="mt-1 text-slate-600 shrink-0" />
                                        {ref}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="pt-4 border-t border-white/5">
                            <h4 className="text-sm font-semibold text-slate-500 mb-3 flex items-center gap-2 uppercase tracking-wider text-xs">
                                Limitations
                            </h4>
                            <ul className="space-y-2">
                                {report.evidenceAndProof?.limitations.map((lim, i) => (
                                    <li key={i} className="text-xs text-slate-500 flex items-start gap-2 italic">
                                        <span className="text-slate-600 mt-0.5">•</span>
                                        {lim}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <FeedbackModal
                isOpen={showFeedback}
                onClose={() => setShowFeedback(false)}
                reportId={report.id}
            />
        </div>
    );
};

// Helper Components

const VerdictBadge: React.FC<{ verdict: AuthenticityVerdict }> = ({ verdict }) => {
    const config = {
        'Authentic': { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: CheckCircle },
        'AI-Generated': { color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20', icon: AlertOctagon },
        'Digitally Created': { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: AlertTriangle },
        'Inconclusive': { color: 'text-slate-300', bg: 'bg-slate-500/10', border: 'border-slate-500/20', icon: HelpCircle },
    }[verdict];

    const Icon = config.icon;

    return (
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border w-fit ${config.bg} ${config.border} ${config.color}`}>
            <Icon size={16} />
            <span className="font-semibold text-sm">{verdict}</span>
        </div>
    );
}

const FactVerdictBadge: React.FC<{ verdict: FactCheckVerdict }> = ({ verdict }) => {
    const config = {
        'Likely Accurate': { color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        'Possibly Inaccurate': { color: 'text-rose-400', bg: 'bg-rose-500/10' },
        'Unverifiable': { color: 'text-slate-400', bg: 'bg-slate-500/10' },
    }[verdict];

    return (
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${config.bg} ${config.color}`}>
            {verdict}
        </span>
    );
}

const getRiskColor = (level: RiskLevel) => {
    switch (level) {
        case 'Low': return "text-emerald-400";
        case 'Medium': return "text-amber-400";
        case 'High': return "text-orange-400";
        case 'Critical': return "text-rose-500";
        default: return "text-slate-400";
    }
}
