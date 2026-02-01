import React, { useEffect, useState } from 'react';
import { Layout } from '../components/common/Layout';
import { getHistory, clearHistory, type HistoryItem } from '../utils/historyStorage';
import { Trash2, Calendar, FileAudio, FileVideo, FileImage, ShieldCheck, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HistoryPage = () => {
    const [history, setHistory] = useState<HistoryItem[]>([]);

    useEffect(() => {
        setHistory(getHistory());

        // Listen for storage updates (in case analysis happens in another tab or is added)
        const handleStorageChange = () => setHistory(getHistory());
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const handleClear = () => {
        if (confirm('Are you sure you want to clear your verification history?')) {
            clearHistory();
            setHistory([]);
        }
    };

    return (
        <Layout>
            <div className="container mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Verification History</h1>
                        <p className="text-slate-400">Your recent media analysis reports.</p>
                    </div>
                    {history.length > 0 && (
                        <button
                            onClick={handleClear}
                            className="flex items-center gap-2 text-rose-400 hover:text-rose-300 transition-colors px-4 py-2 hover:bg-rose-500/10 rounded-lg"
                        >
                            <Trash2 size={18} /> Clear History
                        </button>
                    )}
                </div>

                {history.length === 0 ? (
                    <div className="glass-panel p-12 text-center">
                        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-500">
                            <ShieldCheck size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">No history yet</h3>
                        <p className="text-slate-400 mb-6">Start verifying media to build your evidence library.</p>
                        <Link to="/" className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                            Start Analysis
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {history.map((item) => (
                            <div key={item.id} className="glass-panel p-0 overflow-hidden group hover:border-primary/30 transition-all">
                                {/* Preview Header */}
                                <div className="h-40 bg-slate-900/50 relative border-b border-white/5 flex items-center justify-center overflow-hidden">
                                    {item.mediaPreview ? (
                                        <img src={item.mediaPreview} alt="Preview" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                    ) : (
                                        <div className="flex flex-col items-center gap-2 text-slate-500">
                                            {item.mediaType === 'audio' ? <FileAudio size={48} /> :
                                                item.mediaType === 'video' ? <FileVideo size={48} /> :
                                                    <FileImage size={48} />}
                                            <span className="text-xs uppercase font-medium">{item.mediaType}</span>
                                        </div>
                                    )}

                                    <div className="absolute top-3 right-3">
                                        <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${item.verdict === 'real' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                                                item.verdict === 'fake' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                                                    'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                            }`}>
                                            {item.verdict}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <div className="flex items-start justify-between mb-4">
                                        <h3 className="font-semibold text-white truncate pr-4" title={item.fileName}>
                                            {item.fileName}
                                        </h3>
                                        <span className="text-slate-500 text-xs flex items-center gap-1 shrink-0">
                                            <Calendar size={12} />
                                            {new Date(item.timestamp).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                                        <div className="text-xs text-slate-400">
                                            Confidence: <span className="text-white font-medium">{Math.round(item.confidence * 100)}%</span>
                                        </div>
                                        <button className="text-primary text-sm font-medium hover:text-primary/80 flex items-center gap-1">
                                            View Report <ExternalLink size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export const AboutPage = () => (
    <Layout>
        <div className="glass-panel p-8 max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl font-bold text-white mb-4">About VERACITY</h2>
            <p className="text-slate-300">
                Veracity is an open-source initiative to combat misinformation using client-side AI heuristics
                and metadata analysis.
            </p>
            <p className="text-slate-300">
                We believe in a calm, explainable approach to verification.
            </p>
        </div>
    </Layout>
);
