import React from 'react';
import { Heart, Music, Briefcase, ShoppingBag, Share2, GraduationCap, Video, Star, Phone, Home, Fingerprint } from 'lucide-react';

export const UseCasesSection = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-slate-900/20">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-6">Real-World Applications</h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Veracity brings trust to every digital interaction.
                    </p>
                </div>

                {/* Primary Use Cases Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
                    <UseCaseCard
                        icon={<Heart className="text-pink-500" />}
                        title="Dating & Matrimonial Websites"
                        example="Verifying profile photos and intro videos to detect catfishing, fake identities, and AI-generated faces before users connect."
                    />
                    <UseCaseCard
                        icon={<Music className="text-purple-500" />}
                        title="Audition, Casting & Talent Platforms"
                        example="Checking whether audition videos, singing clips, or voice samples are genuine or AI-generated before shortlisting candidates."
                    />
                    <UseCaseCard
                        icon={<Briefcase className="text-blue-500" />}
                        title="Job Portals & Freelance Platforms"
                        example="Detecting fake resumes, certificates, and identity documents during candidate verification."
                    />
                    <UseCaseCard
                        icon={<ShoppingBag className="text-amber-500" />}
                        title="Online Marketplaces"
                        example="Verifying seller identities and detecting fake product images to prevent scams."
                    />
                    <UseCaseCard
                        icon={<Share2 className="text-cyan-500" />}
                        title="Social Media Platforms"
                        example="Flagging deepfake videos, edited images, and misleading content before it goes viral."
                    />
                    <UseCaseCard
                        icon={<GraduationCap className="text-emerald-500" />}
                        title="Online Education & Exam Platforms"
                        example="Verifying student identity and detecting impersonation during online exams and interviews."
                    />
                    <UseCaseCard
                        icon={<Video className="text-indigo-500" />}
                        title="Video Conferencing & Virtual Meetings"
                        example="Detecting AI-generated faces or voice impersonation in high-risk meetings."
                    />
                    <UseCaseCard
                        icon={<Star className="text-yellow-500" />}
                        title="Influencer & Brand Collaboration"
                        example="Verifying influencer identity and media authenticity before brand deals."
                    />
                    <UseCaseCard
                        icon={<Phone className="text-red-500" />}
                        title="Customer Support & Call Centers"
                        example="Detecting voice cloning in calls used for account takeover or fraud."
                    />
                    <UseCaseCard
                        icon={<Home className="text-orange-500" />}
                        title="Rental & Accommodation Platforms"
                        example="Verifying host and guest identities to prevent fake listings and impersonation."
                    />
                </div>

                {/* Future Scope Subsection */}
                <div className="max-w-4xl mx-auto mb-16">
                    <div className="glass-panel p-8 md:p-10 border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800">
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <span className="p-2 bg-primary/10 rounded-lg text-primary"><Fingerprint size={24} /></span>
                            Future Scope
                        </h3>
                        <div className="flex flex-col md:flex-row gap-6 items-start">
                            <div className="flex-1">
                                <h4 className="text-lg font-semibold text-white mb-2">e-KYC & Identity Verification</h4>
                                <p className="text-slate-300 leading-relaxed">
                                    Detecting fake Aadhaar, PAN, or identity documents during HR onboarding or user signup.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Final Summary */}
                <div className="text-center">
                    <p className="text-lg md:text-xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                        Veracity helps build a safer, more transparent digital ecosystem by ensuring that what you see and hear is real.
                    </p>
                </div>
            </div>
        </section>
    );
};

const UseCaseCard = ({ icon, title, example }: { icon: React.ReactNode, title: string, example: string }) => (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 hover:bg-white/10 transition-all hover:-translate-y-1 group h-full">
        <div className="flex items-start gap-4">
            <div className="mt-1 p-2 rounded-lg bg-slate-900 border border-white/10 group-hover:scale-110 transition-transform shadow-lg">
                {/* Ensure icon sizing is controlled */}
                <div className="w-5 h-5 flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5">
                    {icon}
                </div>
            </div>
            <div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-white/10 pl-3">
                    {example}
                </p>
            </div>
        </div>
    </div>
);
