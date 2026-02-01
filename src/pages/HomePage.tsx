import React, { useState } from 'react';
import { Layout } from '../components/common/Layout';
import { UploadZone } from '../components/features/UploadZone';
import { AnalysisDashboard } from '../components/features/AnalysisDashboard';
import { ReportView } from '../components/features/ReportView';
import { HowItWorksSection } from '../components/features/HowItWorksSection';
import { FeaturesSection } from '../components/features/FeaturesSection';
import { UseCasesSection } from '../components/features/UseCasesSection';
import { FAQSection } from '../components/features/FAQSection';
import type { AnalysisState } from '../types';
import { simulateAnalysis } from '../utils/mockEngine';
import { saveToHistory } from '../utils/historyStorage';

export const HomePage: React.FC = () => {
    const [analysisState, setAnalysisState] = useState<AnalysisState>({
        status: 'idle',
        progress: 0
    });

    const [mediaPreview, setMediaPreview] = useState<string | undefined>(undefined);

    // Auto-analyze if triggered from extension
    React.useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const source = params.get('source');

        if (source === 'extension') {
            // If source is extension, we can try to infer context or just run a default "YouTube" simulation
            // Since we know the user was testing YouTube, we'll force the "YouTube" mock flow.
            // In a real app, we would take 'analysisUrl' and fetch it.

            const mockFile = new File(["dummy content"], "youtube_video_analysis.txt", { type: "text/plain" });

            // Clear params to prevent re-triggering on refresh
            window.history.replaceState({}, '', '/');

            handleFileSelect(mockFile);
        }
    }, []);

    const generateThumbnail = (file: File): Promise<string | undefined> => {
        if (!file.type.startsWith('image/')) {
            return Promise.resolve(undefined);
        }

        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const MAX_WIDTH = 150;
                    const scale = MAX_WIDTH / img.width;
                    canvas.width = MAX_WIDTH;
                    canvas.height = img.height * scale;
                    const ctx = canvas.getContext('2d');
                    ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL(file.type));
                };
                img.onerror = () => resolve(undefined); // Safety fallbacks
                img.src = e.target?.result as string;
            };
            reader.onerror = () => resolve(undefined);
            reader.readAsDataURL(file);
        });
    };

    const startAnalysis = async (input: File | string, thumbnail?: string) => {
        setAnalysisState(prev => ({ ...prev, status: 'analyzing', progress: 10, currentStep: 'Extracting metadata signatures...' }));

        // Progress updates simulation
        const isUrl = typeof input === 'string';
        const steps = isUrl ? [
            { p: 20, text: 'Resolving DNS and checking blacklist...' },
            { p: 40, text: 'Analyzing SSL certificate chain...' },
            { p: 60, text: 'Scanning for look-alike domains...' },
            { p: 80, text: 'Evaluating domain reputation...' },
        ] : [
            { p: 30, text: 'Verifying digital footprints...' },
            { p: 50, text: 'Scanning for generative artifacts...' },
            { p: 70, text: 'Cross-referencing content claims...' },
            { p: 90, text: 'Finalizing trust score...' },
        ];

        let stepIdx = 0;
        const interval = setInterval(() => {
            if (stepIdx < steps.length) {
                setAnalysisState(prev => ({
                    ...prev,
                    progress: steps[stepIdx].p,
                    currentStep: steps[stepIdx].text
                }));
                stepIdx++;
            }
        }, 800);

        try {
            const report = await simulateAnalysis(input);
            clearInterval(interval);

            // Save to history using consistent thumbnail
            saveToHistory({
                id: report.id,
                timestamp: report.timestamp,
                fileName: report.fileName,
                mediaType: report.mediaType as any, // Cast to satisfy history types which might expect only image/video/audio
                verdict: report.authenticity.verdict,
                confidence: report.overallConfidence,
                mediaPreview: thumbnail // Use base64 thumbnail or undefined for non-images
            });

            setAnalysisState({
                status: 'complete',
                progress: 100,
                report
            });
        } catch (err) {
            clearInterval(interval);
            setAnalysisState({
                status: 'error',
                progress: 0,
                error: "Analysis failed. Please try again."
            });
        }
    };

    const handleFileSelect = async (file: File) => {
        // Create temporary preview URL for display
        const previewUrl = URL.createObjectURL(file);
        setMediaPreview(previewUrl);

        // Reset state
        setAnalysisState({ status: 'uploading', progress: 0, currentStep: 'Uploading media encrypted chunk...' });

        // Simulate upload delay
        setTimeout(async () => {
            // Generate permanent thumbnail for history
            const thumbnail = await generateThumbnail(file);
            startAnalysis(file, thumbnail);
        }, 1000);
    };

    const handleUrlSubmit = (url: string) => {
        setAnalysisState({ status: 'analyzing', progress: 0, currentStep: 'Connecting to URL scanner...' });
        startAnalysis(url);
    };

    const handleAnalyzeNew = () => {
        setAnalysisState({ status: 'idle', progress: 0 });
        setMediaPreview(undefined);
    };

    return (
        <Layout>
            <div className="flex flex-col items-center justify-center min-h-[85vh] gap-12 relative z-10 px-4 pt-10">

                {/* Hero Text - Only show if not complete to keep focus on report */}
                {analysisState.status !== 'complete' && (
                    <div className="text-center space-y-6 max-w-3xl animate-fade-in">
                        <h1 className="text-5xl md:text-7xl font-black gradient-text leading-tight">
                            Verify before you trust.
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
                            The world's most advanced media authenticity engine.
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                                Detect deepfakes and verify context in seconds.
                            </span>
                        </p>
                    </div>
                )}

                {/* content switcher */}
                <div className="w-full max-w-4xl">
                    {analysisState.status === 'idle' && (
                        <div id="verify" className="animate-fade-in max-w-3xl mx-auto scroll-mt-24">
                            <UploadZone onFileSelect={handleFileSelect} onUrlSubmit={handleUrlSubmit} isAnalyzing={false} />
                        </div>
                    )}

                    {(analysisState.status === 'uploading' || analysisState.status === 'analyzing') && (
                        <div className="max-w-3xl mx-auto">
                            <AnalysisDashboard state={analysisState} />
                        </div>
                    )}

                    {analysisState.status === 'complete' && analysisState.report && (
                        <div className="animate-fade-in">
                            <ReportView
                                report={analysisState.report}
                                mediaPreview={mediaPreview}
                                onAnalyzeNew={handleAnalyzeNew}
                            />
                        </div>
                    )}

                    {analysisState.status === 'error' && (
                        <div className="text-center text-danger p-8 glass-panel max-w-3xl mx-auto">
                            <p>{analysisState.error}</p>
                            <button
                                onClick={handleAnalyzeNew}
                                className="mt-4 glass-button"
                            >
                                Try Again
                            </button>
                        </div>
                    )}
                </div>

            </div>

            {/* Features Section */}
            <FeaturesSection />

            {/* Use Cases Section */}
            <UseCasesSection />

            {/* How It Works Section - Scrollable on homepage */}
            <HowItWorksSection />

            {/* FAQ Section */}
            <FAQSection />

        </Layout>
    );
};
