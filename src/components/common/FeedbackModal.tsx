import React, { useState } from 'react';
import { X, Send, Check, UploadCloud, Link as LinkIcon, FileText } from 'lucide-react';

interface FeedbackModalProps {
    isOpen: boolean;
    onClose: () => void;
    reportId?: string;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, reportId }) => {
    const [description, setDescription] = useState('');
    const [sourceUrl, setSourceUrl] = useState('');
    const [submitted, setSubmitted] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Submitting evidence for report:", reportId);
        setSubmitted(true);
        setTimeout(() => {
            onClose();
            setSubmitted(false);
            setDescription('');
            setSourceUrl('');
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-lg bg-[#F8FAFC] border border-slate-200 rounded-xl shadow-2xl relative overflow-hidden">
                {!submitted ? (
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">Submit Supporting Evidence</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">
                                    Help improve content verification by sharing additional context or sources about this media.
                                </p>
                            </div>
                            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors ml-4">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Description Field */}
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">
                                    Description <span className="text-rose-500">*</span>
                                </label>
                                <div className="relative group">
                                    <textarea
                                        className="w-full bg-white border border-slate-300 focus:border-[#8b5cf6] rounded-lg p-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#8b5cf6]/10 h-32 resize-none transition-all placeholder:text-slate-400"
                                        placeholder="Describe the evidence or context you're providing..."
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    />
                                    <div className="absolute bottom-3 right-3 text-xs text-slate-400 pointer-events-none">
                                        <FileText size={12} />
                                    </div>
                                </div>
                            </div>

                            {/* Source URL Field */}
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">
                                    Source URL (optional)
                                </label>
                                <div className="relative">
                                    <input
                                        type="url"
                                        className="w-full bg-[#F1F5F9] border border-slate-200 rounded-lg py-2.5 pl-3 pr-10 text-slate-900 placeholder-slate-500 focus:outline-none focus:border-[#8b5cf6] focus:bg-white transition-all"
                                        placeholder="https://example.com/original-source"
                                        value={sourceUrl}
                                        onChange={(e) => setSourceUrl(e.target.value)}
                                    />
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                                        <LinkIcon size={16} />
                                    </div>
                                </div>
                                <p className="text-xs text-slate-500">Link to the original source or fact-check article</p>
                            </div>

                            {/* Supporting Files (Placeholder) */}
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">
                                    Supporting Files (optional)
                                </label>
                                <div className="border border-dashed border-slate-300 rounded-xl p-8 bg-slate-50 hover:bg-white hover:border-[#8b5cf6] transition-all cursor-pointer group text-center">
                                    <div className="flex flex-col items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center group-hover:text-[#8b5cf6] transition-colors text-slate-400">
                                            <UploadCloud size={20} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-700">Click to upload files</p>
                                            <p className="text-xs text-slate-500 mt-1">Max 5 files, 20MB each</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 py-2.5 rounded-lg border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-purple-500/20"
                                >
                                    <Send size={16} /> Submit Evidence
                                </button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <div className="p-12 flex flex-col items-center text-center bg-white">
                        <div className="w-16 h-16 bg-emerald-50 post-emerald-500 rounded-full flex items-center justify-center mb-4 border border-emerald-100">
                            <Check size={32} className="text-emerald-500" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Evidence Submitted!</h3>
                        <p className="text-slate-500 text-sm max-w-xs mx-auto">
                            Thank you for contributing to the Veracity verification network.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};
