import React from 'react';
import { Search } from 'lucide-react';
import type { AnalysisState } from '../../types';

interface AnalysisDashboardProps {
    state: AnalysisState;
}

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ state }) => {
    if (state.status !== 'analyzing') return null;

    return (
        <div className="w-full max-w-2xl mx-auto mt-8 animate-fade-in-scale">
            <div className="glass-panel p-10">
                <div className="flex flex-col items-center gap-8">

                    {/* Scanning Animation */}
                    <div className="relative w-32 h-32 flex items-center justify-center">
                        <div className="absolute inset-0 border-4 border-primary/30 rounded-full animate-pulse-glow"></div>
                        <div className="absolute inset-0 border-t-4 border-primary rounded-full animate-spin"></div>
                        <div className="absolute inset-2 border-t-4 border-cyan-400 rounded-full animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }}></div>
                        <Search className="text-primary w-10 h-10 relative z-10 animate-pulse" />
                    </div>

                    <div className="text-center space-y-3">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            Analyzing Media...
                        </h3>
                        <p className="text-slate-300 text-base min-h-[1.5em] transition-all font-medium">
                            {state.currentStep || "Initializing engine..."}
                        </p>
                    </div>

                    {/* Enhanced Progress Bar */}
                    <div className="w-full space-y-2">
                        <div className="flex justify-between text-sm text-slate-400">
                            <span>Progress</span>
                            <span className="font-bold text-primary">{state.progress}%</span>
                        </div>
                        <div className="w-full h-3 bg-slate-800/80 rounded-full overflow-hidden border border-slate-700/50">
                            <div
                                className="h-full bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500 transition-all duration-500 ease-out relative"
                                style={{ width: `${state.progress}%` }}
                            >
                                <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                            </div>
                        </div>
                    </div>

                    {/* Steps Viz - Enhanced */}
                    <div className="flex justify-between w-full px-4 pt-6 border-t border-white/10">
                        <StepIndicator active={state.progress > 10} label="Upload" />
                        <StepIndicator active={state.progress > 30} label="Hash" />
                        <StepIndicator active={state.progress > 60} label="Authenticity" />
                        <StepIndicator active={state.progress > 85} label="Facts" />
                    </div>

                </div>
            </div>
        </div>
    );
};


const StepIndicator: React.FC<{ active: boolean; label: string }> = ({ active, label }) => (
    <div className={`flex flex-col items-center gap-2 transition-all duration-700 ${active ? 'opacity-100 scale-110' : 'opacity-40 scale-100'}`}>
        <div className={`w-4 h-4 rounded-full transition-all duration-500 ${active ? 'bg-gradient-to-br from-blue-400 to-cyan-400 shadow-[0_0_20px_rgba(59,130,246,0.6)]' : 'bg-slate-600'}`}></div>
        <span className={`text-xs font-semibold uppercase tracking-wider transition-colors ${active ? 'text-blue-400' : 'text-slate-500'}`}>{label}</span>
    </div>
);
