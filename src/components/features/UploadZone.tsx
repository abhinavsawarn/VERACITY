import React, { useCallback, useState } from 'react';
import { Upload, FileVideo, FileAudio, FileImage, AlertCircle } from 'lucide-react';

interface UploadZoneProps {
    onFileSelect: (file: File) => void;
    onUrlSubmit?: (url: string) => void;
    isAnalyzing: boolean;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFileSelect, onUrlSubmit, isAnalyzing }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [inputMode, setInputMode] = useState<'upload' | 'url'>('upload');
    const [urlInput, setUrlInput] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        if (!isAnalyzing) setIsDragging(true);
    }, [isAnalyzing]);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (isAnalyzing) return;

        const file = e.dataTransfer.files[0];
        if (validateFile(file)) {
            onFileSelect(file);
        }
    }, [isAnalyzing, onFileSelect]);

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (validateFile(file)) {
                onFileSelect(file);
            }
        }
    }, [onFileSelect]);

    const handleUrlSubmitAction = () => {
        if (!urlInput) {
            setError("Please enter a valid URL");
            return;
        }

        // Basic URL validation
        try {
            new URL(urlInput.startsWith('http') ? urlInput : `https://${urlInput}`);
        } catch {
            setError("Invalid URL format");
            return;
        }

        if (onUrlSubmit) {
            onUrlSubmit(urlInput);
        }
    };

    const validateFile = (file: File) => {
        const validTypes = ['image/', 'video/', 'audio/'];
        if (!validTypes.some(type => file.type.startsWith(type))) {
            setError("Please upload a valid image, video, or audio file.");
            return false;
        }
        setError(null);
        return true;
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            {/* Tabs */}
            <div className="flex justify-center mb-6 gap-4">
                <button
                    onClick={() => setInputMode('upload')}
                    className={`px-6 py-2 rounded-full font-medium transition-all ${inputMode === 'upload' ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
                >
                    Upload Media
                </button>
                <button
                    onClick={() => setInputMode('url')}
                    className={`px-6 py-2 rounded-full font-medium transition-all ${inputMode === 'url' ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
                >
                    Verify Link
                </button>
            </div>

            {inputMode === 'upload' ? (
                <div
                    className={`glass-panel p-12 text-center transition-all duration-500 border-2 border-dashed relative
            ${isDragging ? 'border-primary bg-primary/20 scale-105' : 'border-slate-600 hover:border-primary/50'}
            ${isAnalyzing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-[1.02]'}
          `}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('file-upload')?.click()}
                >
                    <input
                        type="file"
                        id="file-upload"
                        className="hidden"
                        accept="image/*,video/*,audio/*"
                        onChange={handleFileInput}
                        disabled={isAnalyzing}
                    />

                    <div className="flex flex-col items-center gap-6">
                        <div className={`p-6 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 transition-all duration-500 ${isDragging ? 'scale-125 rotate-12' : 'animate-float'}`}>
                            <Upload className="w-12 h-12 text-primary animate-pulse-glow" />
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-2xl font-bold text-white">Upload media to verify</h3>
                            <p className="text-slate-300 text-base max-w-md mx-auto leading-relaxed">
                                Drag & drop or click to select files.
                                <br />
                                <span className="text-sm text-slate-400">Supports JPG, PNG, MP4, MP3, WAV</span>
                            </p>
                        </div>

                        <div className="flex gap-6 mt-2 text-sm text-slate-400">
                            <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                                <FileImage size={16} className="text-blue-400" /> Images
                            </span>
                            <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                                <FileVideo size={16} className="text-cyan-400" /> Videos
                            </span>
                            <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                                <FileAudio size={16} className="text-emerald-400" /> Audio
                            </span>
                        </div>

                        {error && (
                            <div className="mt-4 flex items-center gap-2 text-danger text-sm bg-danger/10 px-5 py-3 rounded-xl border border-danger/30 animate-fade-in-scale">
                                <AlertCircle size={18} />
                                {error}
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div className="glass-panel p-10 text-center border border-white/10">
                    <div className="flex flex-col items-center gap-6">
                        <div className="p-6 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20">
                            <Upload className="w-12 h-12 text-purple-400 rotate-90" />
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold text-white">Verify a Link</h3>
                            <p className="text-slate-400">Enter a website URL for instant security analysis</p>
                        </div>

                        <div className="w-full max-w-md flex gap-2">
                            <input
                                type="text"
                                placeholder="https://example.com"
                                className="flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                                value={urlInput}
                                onChange={(e) => setUrlInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleUrlSubmitAction()}
                            />
                            <button
                                onClick={handleUrlSubmitAction}
                                className="bg-primary text-white px-6 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                            >
                                Verify
                            </button>
                        </div>

                        {error && (
                            <div className="mt-2 flex items-center gap-2 text-danger text-sm bg-danger/10 px-4 py-2 rounded-lg border border-danger/30">
                                <AlertCircle size={16} />
                                {error}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
