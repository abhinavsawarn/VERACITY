import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-white/5 rounded-xl bg-white/5 overflow-hidden transition-all duration-300 hover:border-primary/20">
            <button
                className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="font-medium text-lg text-slate-200">{question}</span>
                {isOpen ? (
                    <ChevronUp className="text-primary" size={20} />
                ) : (
                    <ChevronDown className="text-slate-500" size={20} />
                )}
            </button>
            <div
                className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                    {answer}
                </div>
            </div>
        </div>
    );
};

export const FAQSection: React.FC = () => {
    const faqs = [
        {
            question: "What does Veracity verify?",
            answer: "Veracity verifies both media authenticity (detecting manipulation in images, videos, and audio) and factual accuracy (checking claims against real-world knowledge)."
        },
        {
            question: "Can media be real but still contain false information?",
            answer: "Yes. Use of authentic footage in a misleading context is common. Veracity checks both the integrity of the file and the accuracy of the content."
        },
        {
            question: "How accurate is Veracity?",
            answer: "Veracity provides a confidence score based on AI analysis. While highly advanced, results are probabilistic. We provide explainable reports to help you make informed decisions."
        },
        {
            question: "Does Veracity store my uploads?",
            answer: "Privacy is our priority. Media is analyzed securely and we do not permanently store your personal uploads without your explicit consent."
        },
        {
            question: "What does “Unverifiable” mean?",
            answer: "This means the AI could not find enough reliable data to confirm or deny the content. This avoids false confidence."
        },
        {
            question: "Does Veracity replace human fact-checkers?",
            answer: "No. Veracity is a tool to assist professionals and users by rapidly processing data. It complements human judgment."
        },
        {
            question: "How does the browser extension work?",
            answer: "Once installed, a small Veracity logo appears in your browser. Click it to verify visible media on any webpage instantly."
        },
        {
            question: "Can I download or share reports?",
            answer: "Yes. You can download detailed reports or share a secure link to the verification results to promote responsible information sharing."
        },
        {
            question: "Who is Veracity for?",
            answer: "Veracity is designed for everyone—journalists, students, researchers, and everyday users who want to verify what they see online."
        }
    ];

    return (
        <section className="py-20 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 max-w-4xl">
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-4">
                        <HelpCircle size={16} />
                        <span>Common Questions</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold">Everything you need to know</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Understanding how Veracity works is the first step towards a more truthful internet.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                </div>
            </div>
        </section>
    );
};
