import type { AnalysisReport, AuthenticityVerdict, FactCheckClaim, MediaType, RiskLevel, KYCVerificationResult } from '../types';

const MOCK_DELAY = 3000;


// Deterministic Random Helper
const getSeededRandom = (seedStr: string) => {
    let hash = 0;
    for (let i = 0; i < seedStr.length; i++) {
        const char = seedStr.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    let seed = Math.abs(hash);

    return () => {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
    };
};


export const simulateAnalysis = (input: File | string): Promise<AnalysisReport> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const isUrl = typeof input === 'string';
            const file = !isUrl ? (input as File) : null;
            const url = isUrl ? (input as string) : "";

            const seedStr = isUrl ? url : file!.name + file!.size;
            const random = getSeededRandom(seedStr);

            // ------------------------------------------------------------------
            // URL VERIFICATION LOGIC
            // ------------------------------------------------------------------
            if (isUrl) {
                // STEP 1: URL NORMALIZATION
                const normalizedUrl = url.toLowerCase().trim().replace(/\/$/, "");
                const domain = normalizedUrl.replace(/(^\w+:|^)\/\//, '').split('/')[0];

                // Known official domains
                const officialDomains = ['uidai.gov.in', 'digilocker.gov.in', 'nsdl.co.in', 'incometax.gov.in'];

                // STEP 3: DOMAIN SIMILARITY & SPOOFING DETECTION (Simulated)
                const isOfficial = officialDomains.some(d => domain.endsWith(d));
                const isSpoof = !isOfficial && (domain.includes('uidai') || domain.includes('gov') || domain.includes('kyc'));

                // Randomize risk factors if not explicitly spoof
                const hasSsl = normalizedUrl.startsWith('https');
                const domainAgeDays = isOfficial ? 5000 : (isSpoof ? Math.floor(random() * 30) : Math.floor(random() * 2000));

                // STEP 7: FINAL LINK VERDICT
                let riskScore = 0;
                let verdict: 'Safe' | 'Suspicious' | 'Highly Suspicious' = 'Safe';
                const reasons: string[] = [];

                if (isOfficial) {
                    riskScore = 5;
                    verdict = 'Safe';
                    reasons.push("Domain is on the official government whitelist.");
                    reasons.push("SSL Certificate is valid and issued by a trusted CA.");
                    reasons.push(`Domain age is > 10 years (${domainAgeDays} days).`);
                } else if (!hasSsl) {
                    riskScore = 85;
                    verdict = 'Highly Suspicious';
                    reasons.push("Critical: Website is using HTTP (Insecure).");
                    reasons.push("Data transmitted is visible to attackers.");
                } else if (isSpoof) {
                    riskScore = 92;
                    verdict = 'Highly Suspicious';
                    reasons.push(`Spoofing Detected: Domain '${domain}' imitates official government portals.`);
                    reasons.push("High Levenshtein distance similarity to 'uidai.gov.in'.");
                    reasons.push(`Suspiciously new domain (registered ${domainAgeDays} days ago).`);
                } else {
                    // Random logic for other URLs
                    if (random() > 0.7) {
                        riskScore = 65;
                        verdict = 'Suspicious';
                        reasons.push("Domain has low reputation score in threat intelligence feeds.");
                        reasons.push("Multiple redirects detected before final destination.");
                    } else {
                        riskScore = 15;
                        verdict = 'Safe';
                        reasons.push("No phishing indicators found.");
                        reasons.push("SSL certificate is valid.");
                    }
                }

                const report: AnalysisReport = {
                    id: crypto.randomUUID(),
                    timestamp: new Date().toISOString(),
                    mediaType: 'url',
                    fileName: domain,
                    contentSummary: `Verification of URL: ${normalizedUrl}`,
                    analysisSource: "Veracity LinkGuard Engine v1.0",
                    authenticity: {
                        verdict: verdict === 'Safe' ? 'Authentic' : 'Inconclusive',
                        confidence: 100 - riskScore,
                        details: reasons,
                        riskLevel: riskScore > 80 ? 'Critical' : riskScore > 50 ? 'Medium' : 'Low'
                    },
                    urlVerification: {
                        risk_score: riskScore,
                        verdict,
                        reasons,
                        details: {
                            domainAge: `${domainAgeDays} days`,
                            sslStatus: hasSsl ? 'Valid' : 'Missing',
                            redirects: isSpoof ? 3 : 0,
                            ipRedirection: false,
                            domainSimilarity: isSpoof
                        }
                    },
                    contentAccuracy: {
                        overall_status: riskScore > 50 ? 'Partially Misleading' : 'Accurate',
                        reason: verdict === 'Safe' ? "Domain is trusted." : "Potential phishing attempt."
                    },
                    claims: [],
                    evidenceAndProof: {
                        signals: ["URL Structural Analysis", "SSL Handshake Verification"],
                        inconsistencies: isSpoof ? ["Visual cloning of government UI suspected"] : [],
                        methods: ["Proprietary LinkScout API", "Google Safe Browsing Lookup"],
                        references: ["Official White-list Database"],
                        limitations: ["Cannot scan pages behind login walls"]
                    },
                    evidence: reasons,
                    overallConfidence: 100 - riskScore
                };

                resolve(report);
                return;
            }

            // ------------------------------------------------------------------
            // FILE ANALYSIS LOGIC (Existing + e-KYC)
            // ------------------------------------------------------------------
            const filename = file ? file.name.toLowerCase() : "";
            const mediaType = file ? (file.type.startsWith('video') ? 'video' : file.type.startsWith('audio') ? 'audio' : 'image') as MediaType : 'url';

            // Logic for demo purposes:
            // Enhanced keyword detection for "fake", "ai", or "manipulated" in filename
            const lowerName = filename.toLowerCase();
            const fakeKeywords = ['fake', 'ai', 'gen', 'synth', 'diffusion', 'midjourney', 'dalle', 'statue', 'storm', 'day after', 'movie'];
            const suspiciousKeywords = ['edit', 'sus', 'shop', 'modified', 'filter', 'liberty', 'nyc', 'cloud'];

            // Heuristic: If it's a generic upload name (often used in testing), skew towards suspicious
            const isGenericUpload = lowerName.startsWith('uploaded_media') || lowerName.startsWith('image') || /^\d+\.(jpg|png|jpeg|webp)$/i.test(lowerName);

            // SPECIAL TEST CASE: If likely a test upload, force specific outcomes based on the complexity of the hash
            let isFake = false;
            let isSuspicious = false;

            if (lowerName.includes('uploaded_media') || lowerName.includes('test')) {
                // Alternating logic for testing: 
                // If the random value from the seed is > 0.5 -> Fake
                isFake = random() > 0.5;
            } else {
                // Keywords that specifically trigger the "AI" scenario
                const aiContentKeywords = ['temple', 'portal', 'glow', 'fantasy', 'ruins', 'ancient', 'underwater', 'finance', 'minister', 'wiretap', 'clone', 'portrait', 'headshot', 'face', 'suit', 'formal', 'man', 'woman', 'person'];

                const isFakeKeyword = fakeKeywords.some(k => lowerName.includes(k)) || aiContentKeywords.some(k => lowerName.includes(k));

                // Logic: 
                // 1. Explicit Fake Keyword -> AI
                // 2. Generic Upload -> 40% chance of AI (higher probability for testing)
                isFake = isFakeKeyword || (isGenericUpload && random() > 0.6);

                // 1. Explicit Suspicious Keyword -> Suspicious
                // 2. Generic Upload (if not Fake) -> 80% chance of remaining Suspicious
                isSuspicious = suspiciousKeywords.some(k => lowerName.includes(k)) || (isGenericUpload && !isFake && random() > 0.2);
            }


            // 1. Determine Media Authenticity (Independent Track)
            // Logic: fakeKeywords -> AI-Generated, suspiciousKeywords -> Manipulated, else -> Likely Real
            let verdict: AuthenticityVerdict = 'Authentic';
            let riskLevel: RiskLevel = 'Low';
            let authenticityConfidence = 85 + Math.floor(random() * 14);
            let authenticityDetails: string[] = [
                "Metadata consistent with capture device.",
                "No visual anomalies detected.",
                "Lighting direction is physically accurate."
            ];

            if (isFake) {
                verdict = 'AI-Generated';
                riskLevel = 'Critical';
                authenticityConfidence = 92 + Math.floor(random() * 7);
                authenticityDetails = [
                    "High-frequency noise patterns match generative AI signatures.",
                    "Inconsistent shadow falloff detected.",
                    "Metadata missing critical EXIF fields.",
                    "Visual content matches known generated patterns."
                ];
            } else if (isSuspicious) {
                verdict = 'Digitally Created';
                riskLevel = 'Medium';
                authenticityConfidence = 75 + Math.floor(random() * 15);
                authenticityDetails = [
                    "Compression artifacts suggest re-encoding.",
                    "Multiple JPEG compression cycles detected.",
                    "Metadata timeline is inconsistent.",
                    "Anomalies in lighting structure found."
                ];
            }

            // 2. Determine Content Accuracy & Narrative (Independent Track)
            // Logic: Select a random "Scenario" to generate specific, story-like content

            interface Scenario {
                type: 'Authentic' | 'Fake' | 'Manipulated';
                keywords: string[];
                summary: string;
                claims: FactCheckClaim[];
                contentStatus: 'Accurate' | 'Partially Misleading' | 'Contains False Claims';
                contentReason: string;
            }

            const videoScenarios: Scenario[] = [
                // 1. Authentic Political/Social Event
                {
                    type: 'Authentic',
                    keywords: ['speech', 'leader', 'metro', 'pune', 'rally', 'townhall'],
                    summary: "A local community leader in Pune addresses a crowded town hall meeting regarding the new Metro rail expansion. He outlines the proposed route changes affecting the Kothrud district and addresses resident concerns. The speech emphasizes a compensation package of ₹5 lakhs per affected family.",
                    contentStatus: 'Accurate',
                    contentReason: "Speech content matches official municipal records and news reports from the event date.",
                    claims: [
                        { id: '1', claim: "Proposed Metro route diverts through Kothrud district.", verdict: 'Likely Accurate', explanation: "Matches published DP (Development Plan) 2025 maps.", confidence: 96 },
                        { id: '2', claim: "Compensation offered is ₹5 lakhs per family.", verdict: 'Likely Accurate', explanation: "Verified against municipal corporation meeting minutes.", confidence: 94 }
                    ]
                },
                // 2. Misleading Context (Real Video, False Context)
                {
                    type: 'Authentic',
                    keywords: ['panic', 'stampede', 'station', 'mumbai', 'bomb', 'scare'],
                    summary: "The video shows a large group of people running through a train station in Mumbai. The caption claims panic caused by a bomb scare today.",
                    contentStatus: 'Contains False Claims',
                    contentReason: "Visuals are authentic but from a different event (2017 monsoon flooding).",
                    claims: [
                        { id: '1', claim: "Event depicts a bomb scare panic at Dadar station.", verdict: 'Possibly Inaccurate', explanation: "Reverse image search links footage to 2017 Elphinstone Road stampede/flooding incident.", confidence: 99 },
                        { id: '2', claim: "Footage is from today.", verdict: 'Possibly Inaccurate', explanation: "Weather and clothing indicate monsoon season, contradicting current summer weather.", confidence: 95 }
                    ]
                },
                // 3. AI Generated (Deepfake Leader)
                {
                    type: 'Fake',
                    keywords: ['finance', 'minister', 'ban', 'currency', 'rbi', 'speech'],
                    summary: "A video appearing to show the Finance Minister announcing a surprise 'Digital Currency Ban' effective immediately.",
                    contentStatus: 'Contains False Claims',
                    contentReason: "No such policy has been announced; official channels confirm the video is a fabrication.",
                    claims: [
                        { id: '1', claim: "Government to ban digital currency effective immediately.", verdict: 'Possibly Inaccurate', explanation: "Official RBI press releases explicitly deny any such ban.", confidence: 99 },
                        { id: '2', claim: "Finance Minister made this specific address.", verdict: 'Possibly Inaccurate', explanation: "Lip-sync analysis reveals audio-visual mismatch.", confidence: 98 }
                    ]
                },
                // 4. Digitally Created (Manipulated Tech Demo)
                {
                    type: 'Manipulated',
                    keywords: ['tech', 'demo', 'hologram', 'phone', 'future', '3d'],
                    summary: "A tech demonstration video showcases a new 'holographic smartphone' projecting a 3D interface into mid-air.",
                    contentStatus: 'Partially Misleading',
                    contentReason: "The projection effects are post-production CGI, not real-time capability.",
                    claims: [
                        { id: '1', claim: "Device projects interactive 3D holograms in mid-air.", verdict: 'Possibly Inaccurate', explanation: "Physics analysis suggests impossibility; 'hologram' behaves like a 2D Overlay.", confidence: 90 },
                        { id: '2', claim: "Audience reaction is genuine.", verdict: 'Likely Accurate', explanation: "Crowd footage appears real, likely filmed reacting to a blank screen.", confidence: 85 }
                    ]
                }
            ];

            const imageScenarios: Scenario[] = [
                {
                    type: 'Authentic',
                    keywords: ['fire', 'wildfire', 'smoke', 'forest', 'disaster'],
                    summary: "The photograph captures a massive wildfire engulfing a hillside in Himachal Pradesh. Local residents are seen watching from a distance as smoke billows into the sky.",
                    contentStatus: 'Accurate',
                    contentReason: "Visuals align with reported forest fire incidents verified by satellite thermal imaging.",
                    claims: [
                        { id: '1', claim: "Image depicts active forest fire in Himachal region.", verdict: 'Likely Accurate', explanation: "Topography and vegetation match Solan district characteristics.", confidence: 97 },
                        { id: '2', claim: "Helicopters are actively deployed for firefighting.", verdict: 'Likely Accurate', explanation: "Aircraft markings match state disaster response force fleet.", confidence: 92 }
                    ]
                },
                {
                    type: 'Authentic',
                    keywords: ['flood', 'cars', 'water', 'city', 'rain', 'street'],
                    summary: "The image shows a flooded street filled with submerged cars. Shared with the claim that it depicts 'flooding in Dubai' from yesterday's storm.",
                    contentStatus: 'Contains False Claims',
                    contentReason: "Image is authentic but chronologically and geographically misplaced.",
                    claims: [
                        { id: '1', claim: "Photo shows recent flooding in Dubai.", verdict: 'Possibly Inaccurate', explanation: "License plate styles confirm this is from Chennai 2015 floods, not Dubai.", confidence: 99 },
                        { id: '2', claim: "Event occurred yesterday.", verdict: 'Possibly Inaccurate', explanation: "Metadata timeline places capture date in December 2015.", confidence: 98 }
                    ]
                },
                {
                    type: 'Fake',
                    keywords: ['temple', 'underwater', 'portal', 'glow', 'fantasy', 'ai', 'ruins', 'ancient'],
                    summary: "A hyper-realistic image of a glowing ancient structure, resembling a portal or temple, possibly submerged or in a fantasy setting. The architecture features intricate lighting and bioluminescent elements.",
                    contentStatus: 'Contains False Claims',
                    contentReason: "The architecture defies structural engineering physics and matches known AI art styles (Midjourney/DALL-E).",
                    claims: [
                        { id: '1', claim: "Shows a real discovered archaeological site.", verdict: 'Possibly Inaccurate', explanation: "No such site exists in historical records.", confidence: 99 },
                        { id: '2', claim: "Lighting suggests natural bioluminescence.", verdict: 'Possibly Inaccurate', explanation: "Light sources have no logical origin; typical of diffusion model rendering.", confidence: 95 }
                    ]
                },
                {
                    type: 'Manipulated',
                    keywords: ['cat', 'leopard', 'snow', 'animal', 'forest', 'nature'],
                    summary: "The photograph appears to show a rare 'Snow Leopard' sighting in a dense tropical rainforest of Kerala.",
                    contentStatus: 'Contains False Claims',
                    contentReason: "Image is a composite; the leopard has been digitally masked onto a rainforest background.",
                    claims: [
                        { id: '1', claim: "Snow Leopard spotted in Kerala rainforest.", verdict: 'Possibly Inaccurate', explanation: "Snow Leopards are high-altitude alpine species; habitat mismatch is impossible.", confidence: 99 },
                        { id: '2', claim: "Shadows on the animal match the environment.", verdict: 'Possibly Inaccurate', explanation: "Light source on the leopard comes from the left, while the forest is lit from above.", confidence: 88 }
                    ]
                },
                // 5. AI Generated (Professional Headshot)
                {
                    type: 'Fake',
                    keywords: ['profile', 'face', 'headshot', 'portrait', 'man', 'woman', 'suit', 'formal', 'avatar', 'professional', 'human', 'person'],
                    summary: "A high-resolution professional headshot of a young individual in formal business attire. The subject is looking directly at the camera with a neutral expression.",
                    contentStatus: 'Contains False Claims',
                    contentReason: "Micro-features indicate synthetic generation (pupil shape irregularities, symmetry errors in clothing).",
                    claims: [
                        { id: '1', claim: "Photo depicts a real person.", verdict: 'Possibly Inaccurate', explanation: "GAN/Diffusion artifacts found in hair strands and ear structure.", confidence: 96 },
                        { id: '2', claim: "Image is a standard studio photograph.", verdict: 'Possibly Inaccurate', explanation: "Background depth of field is inconsistent with optical lens physics.", confidence: 92 }
                    ]
                }
            ];

            // Scenarios specifically for AUDIO
            const audioScenarios: Scenario[] = [
                // 1. Authentic Audio
                {
                    type: 'Authentic',
                    keywords: ['meeting', 'deal', 'merger', 'secret', 'leaked'],
                    summary: "The audio clip captures a private conversation between two corporate executives discussing a merger deal. Ambient noise suggests a recording in a busy restaurant or cafe.",
                    contentStatus: 'Accurate',
                    contentReason: "Voice biometrics match known public speaking samples; timeline aligns with deal announcement.",
                    claims: [
                        { id: '1', claim: "Speakers are CEO of TechCorp and CFO of DataSys.", verdict: 'Likely Accurate', explanation: "Voiceprint analysis confirms >98% match with public records.", confidence: 99 },
                        { id: '2', claim: "Merger price discussed is $45 per share.", verdict: 'Likely Accurate', explanation: "Matches final filing price with SEC.", confidence: 95 }
                    ]
                },
                // 2. Misleading Context
                {
                    type: 'Authentic',
                    keywords: ['fire', 'emergency', 'call', '911', 'help'],
                    summary: "The recording features a frantic emergency call reporting a fire surrounding 'The Old Mill'. Shared as a live incident.",
                    contentStatus: 'Contains False Claims',
                    contentReason: "Audio is authentic but from a 2018 incident, not the current event.",
                    claims: [
                        { id: '1', claim: "Recording is from the current wildfire event.", verdict: 'Possibly Inaccurate', explanation: "Reference database matches this call to the 2018 Camp Fire archives.", confidence: 99 },
                        { id: '2', claim: "Caller identifies as a firefighter.", verdict: 'Likely Accurate', explanation: "Terminology and protocol usage are consistent with emergency personnel.", confidence: 90 }
                    ]
                },
                // 3. AI Generated
                {
                    type: 'Fake',
                    keywords: ['wiretap', 'election', 'bribe', 'scandal', 'opposition'],
                    summary: "The audio purports to be a leaked wiretap of a prominent political leader admitting to election interference. Voice quality is unnaturally clear.",
                    contentStatus: 'Contains False Claims',
                    contentReason: "Spectral analysis reveals artifacts typical of TTS (Text-to-Speech) cloning models.",
                    claims: [
                        { id: '1', claim: "Speaker is the Opposition Leader.", verdict: 'Possibly Inaccurate', explanation: "Prosody is unnatural; matches 'VoiceClone v2' model signatures.", confidence: 98 },
                        { id: '2', claim: "Admitted to bribes on date X.", verdict: 'Possibly Inaccurate', explanation: "Alibi verification places the subject in a public televised debate at that exact time.", confidence: 99 }
                    ]
                },
                // 4. Digitally Created
                {
                    type: 'Manipulated',
                    keywords: ['interview', 'celebrity', 'diet', 'pill', 'endorsement'],
                    summary: "The clip sounds like a celebrity interview endorsing a controversial product, but the conversation flow is disjointed.",
                    contentStatus: 'Partially Misleading',
                    contentReason: "Audio has been spliced/rearranged to change the meaning of the statement.",
                    claims: [
                        { id: '1', claim: "Celebrity endorses 'MiracleDiet' pills.", verdict: 'Possibly Inaccurate', explanation: "Contextual analysis shows sentence splicing.", confidence: 95 },
                        { id: '2', claim: "Interview aired on National Radio.", verdict: 'Likely Accurate', explanation: "Host voice and jingles match standard broadcast assets.", confidence: 92 }
                    ]
                }
            ];

            // Scenarios specifically for YOUTUBE Simulation
            const youtubeScenarios: Scenario[] = [
                {
                    type: 'Authentic', // Mapped from 'Likely Reliable'
                    keywords: ['youtube', 'video', 'explain', 'tutorial', 'review', 'coffee', 'health'],
                    summary: "The video 'Is Coffee Bad For You?' examines recent health studies on caffeine consumption. It claims moderate intake reduces heart disease risk but warns against excessive sugar additives. The host cites a 2024 WHO report.",
                    contentStatus: 'Accurate', // Overall Assessment: Likely Reliable
                    contentReason: "Claims are supported by cited WHO 2024 report and general scientific consensus.",
                    claims: [
                        { id: '1', claim: "Moderate coffee intake lowers heart disease risk.", verdict: 'Likely Accurate', explanation: "Consistent with recent meta-analyses (e.g., PubMed 2023).", confidence: 95 },
                        { id: '2', claim: "Sugar additives are the primary health risk.", verdict: 'Likely Accurate', explanation: "Widely accepted nutritional fact.", confidence: 98 }
                    ]
                },
                {
                    type: 'Manipulated', // Mapped from 'Possibly Misleading'
                    keywords: ['conspiracy', 'secret', 'truth', 'government', 'hidden', '5g', 'bird'],
                    summary: "The video 'The Hidden Truth About 5G' claims that 5G towers are responsible for recent bird migration pattern changes. It uses cherry-picked charts and anecdotal evidence.",
                    contentStatus: 'Contains False Claims', // Overall Assessment: Possibly Misleading
                    contentReason: "Correlation implies causation fallacy; no scientific evidence links 5G to migration variance.",
                    claims: [
                        { id: '1', claim: "5G towers disrupt bird magnetic navigation.", verdict: 'Possibly Inaccurate', explanation: "Audubon Society reports cite climate change, not RF, as primary driver.", confidence: 92 },
                        { id: '2', claim: "Government is hiding the updated impact report.", verdict: 'Unverifiable', explanation: "Conspiracy claim with no evidence provided.", confidence: 85 }
                    ]
                }
            ];

            // Determine if it's a YouTube simulation
            const isYouTube = lowerName.includes('youtube');

            const pool = isYouTube ? youtubeScenarios : (mediaType === 'image') ? imageScenarios : (mediaType === 'audio') ? audioScenarios : videoScenarios;

            // Priority 1: Keyword Match in Filename
            let selectedScenario = pool.find(s => s.keywords.some(k => lowerName.includes(k)));

            // Priority 2: Fallback Logic based on flags if no keyword match
            if (!selectedScenario) {
                if (isFake) {
                    // Default to ONE OF the "Fake" scenarios (Temple OR Headshot) randomly
                    const fakeScenarios = pool.filter(s => s.type === 'Fake');
                    selectedScenario = fakeScenarios[Math.floor(random() * fakeScenarios.length)];
                } else if (isSuspicious) {
                    // Default to Manipulated
                    selectedScenario = pool.find(s => s.type === 'Manipulated') || pool[3];
                } else {
                    // Default to Authentic
                    selectedScenario = pool[0];
                }
            }

            // SPECIAL OVERRIDE: If the file is a generic upload and suspected to be Fake/Suspicious, 
            // Randomly Pick between Temple or Headshot
            if (mediaType === 'image' && isGenericUpload && (isFake || isSuspicious)) {
                const fakeScenarios = pool.filter(s => s.type === 'Fake');
                selectedScenario = fakeScenarios[Math.floor(random() * fakeScenarios.length)];
            }

            // Force Verdict Sync: The scenario might override the earlier 'verdict' calculation
            // If we matched a 'Fake' scenario by keyword, we must ensure verdict is AI-Generated.
            if (selectedScenario && selectedScenario.type === 'Fake') {
                verdict = 'AI-Generated';
                riskLevel = 'Critical';
            } else if (selectedScenario && selectedScenario.type === 'Manipulated') {
                verdict = 'Digitally Created';
                riskLevel = 'Medium';
            } else if (selectedScenario && selectedScenario.type === 'Authentic') {
                verdict = 'Authentic';
                // Keep risk level based on content status (handled below)
            }

            // Sync variables
            const contentStatus = selectedScenario.contentStatus;
            const contentReason = selectedScenario.contentReason;
            const claimsList = selectedScenario.claims;

            // 3. Evidence & Proof Logic (Expanded)
            let evidenceProof: any = {
                signals: [],
                inconsistencies: [],
                methods: [],
                references: [],
                limitations: []
            };

            // Recalculate 'isFake' for evidence logic based on final verdict
            const isFinalFake = verdict === 'AI-Generated';
            const isFinalSuspicious = verdict === 'Digitally Created';

            if (isFinalFake) {
                evidenceProof = {
                    signals: [
                        "High-frequency noise patterns match generative AI signatures (Diffusion-based).",
                        "Visual content lacks consistent sensor noise profile (ISO 0 equivalent).",
                        "Metadata analysis reveals stripped EXIF data typical of generated outputs."
                    ],
                    inconsistencies: [
                        "Inconsistent shadow falloff direction between foreground and background elements.",
                        "Anatomical anomalies detected in background figures (hands/structures).",
                        "Texture repetition observed in complex surfaces."
                    ],
                    methods: [
                        "Error Level Analysis (ELA) for compression artifacts.",
                        "Frequency domain analysis for GAN/Diffusion fingerprints.",
                        "Reverse image search for source attribution."
                    ],
                    references: [
                        "No matching authentic source found in public media repositories.",
                        "Visual style matches known Midjourney v5.2 patterns."
                    ],
                    limitations: [
                        "Cannot definitively identify the specific generator model version.",
                        "Biometric verification failed due to synthetic facial features."
                    ]
                };
            } else if (isFinalSuspicious) {
                evidenceProof = {
                    signals: [
                        "Double compression artifacts suggest the image was re-saved multiple times.",
                        "Metadata creation date is significantly later than the visual content context.",
                        "Local noise variances detected in specific regions (potential splicing)."
                    ],
                    inconsistencies: [
                        "Lighting on the subject does not match the environment's light source.",
                        "Pixel grid alignment error found at object boundaries.",
                        "Metadata geolocation does not align with visual landmarks."
                    ],
                    methods: [
                        "Metadata cross-referencing with visual cues.",
                        "JPEG Ghost analysis for resaving detection.",
                        "Shadow consistency mapping."
                    ],
                    references: [
                        "Similar content found on social media with different context.",
                        "Weather data for the claimed location/time does not match visual conditions."
                    ],
                    limitations: [
                        "Low resolution prevents detailed forensic analysis of fine details.",
                        "Original source file not available for bit-for-bit comparison."
                    ]
                };
            } else {
                evidenceProof = {
                    signals: [
                        "Consistent sensor noise profile across the entire image (matches ISO 100).",
                        "Metadata (EXIF) is complete and consistent with the claiming device.",
                        "Light and shadow direction analysis shows physical accuracy."
                    ],
                    inconsistencies: [
                        "No visual or structural inconsistencies detected.",
                        "Timeline of events aligns with metadata timestamps.",
                        "Geographic features match claimed location data."
                    ],
                    methods: [
                        "Reverse image search (no earlier instances found).",
                        "Metadata integrity check (passed).",
                        "Physical lighting model verification."
                    ],
                    references: [
                        "Visuals corroborated by third-party checks.",
                        "Location verified against satellite imagery."
                    ],
                    limitations: [
                        "Analysis limited to digital forensics; physical scene verification not possible.",
                        "Cannot rule out sophisticated analog staging."
                    ]
                };
            }

            // 4. Critical Override Logic
            // If Content is Inaccurate, Overall Confidence must be penalized, even if Authenticity is High.
            let explicitOverallConfidence = authenticityConfidence;

            if (contentStatus === 'Contains False Claims') {
                // If claims are false, we cannot trust the media's message, regardless of its authenticity.
                // Cap confidence at 45% (Low)
                explicitOverallConfidence = Math.min(explicitOverallConfidence, 45);
            } else if (contentStatus === 'Partially Misleading') {
                // Cap confidence at 65% (Medium)
                explicitOverallConfidence = Math.min(explicitOverallConfidence, 65);
            }

            // ------------------------------------------------------------------
            // e-KYC VERIFICATION LOGIC (Triggered for 'aadhaar' or 'pan' files)
            // ------------------------------------------------------------------
            let kycResult: KYCVerificationResult | undefined;
            const isKycDoc = lowerName.includes('aadhaar') || lowerName.includes('pan') || lowerName.includes('kyc');

            if (isKycDoc) {
                // Simulate 8-step e-KYC process
                // If filename is exactly "aadhaar_fake.jpg" or contains "spoof" -> Rejected
                const isFakeKyc = lowerName.includes('fake') || lowerName.includes('spoof') || (random() > 0.7 && !lowerName.includes('real'));

                kycResult = {
                    status: isFakeKyc ? 'Rejected' : 'Approved',
                    confidence: isFakeKyc ? 10 : 98,
                    issues: [],
                    steps: {
                        documentIntake: true,
                        ocrValidation: !isFakeKyc,
                        qrVerification: !isFakeKyc,
                        faceMatching: !isFakeKyc,
                        liveness: !isFakeKyc,
                        tamperingAnalysis: true,
                        crossConsistency: !isFakeKyc
                    }
                };

                if (isFakeKyc) {
                    kycResult.issues.push("STEP 3: QR Code Verification Failed - Digital signature mismatch.");
                    kycResult.issues.push("STEP 4: Face Matching - Deepfake/Replay attack suspected.");
                    kycResult.issues.push("STEP 2: OCR - Data formatting anomaly (Aadhaar number invalid checksum).");

                    // Override standard verdicts
                    verdict = 'Digitally Created';
                    riskLevel = 'Critical';
                    authenticityConfidence = 20;
                    authenticityDetails = ["QR Code data does not match visible text.", "Face liveness check failed."];
                } else {
                    authenticityDetails.push("e-KYC: QR Code digital signature verified.");
                    authenticityDetails.push("e-KYC: Face match with live reference confirmed.");
                }
            }

            const report: AnalysisReport = {
                id: crypto.randomUUID(),
                timestamp: new Date().toISOString(),
                mediaType,
                fileName: file!.name,
                contentSummary: selectedScenario.summary,
                analysisSource: "Veracity Engine (Multi-Modal v2.4)",
                authenticity: {
                    verdict,
                    confidence: authenticityConfidence,
                    details: authenticityDetails,
                    riskLevel
                },
                contentAccuracy: {
                    overall_status: contentStatus,
                    reason: contentReason
                },
                claims: claimsList,
                evidence: [
                    `Digital fingerprint: ${isFinalFake ? 'Synthetic' : 'Organic'}.`,
                    `Sensor noise profile ${isFinalFake ? 'absent' : 'consistent (ISO 100)'}.`,
                    `Error Level Analysis (ELA) score: ${isFinalFake ? '0.2 (High Variance)' : '0.9 (Consistent)'}.`
                ],
                evidenceAndProof: evidenceProof,
                overallConfidence: explicitOverallConfidence,
                kycVerification: kycResult
            };

            resolve(report);
        }, MOCK_DELAY);
    });
};
