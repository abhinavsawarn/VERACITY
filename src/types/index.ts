export type MediaType = 'image' | 'video' | 'audio' | 'url' | 'document';


export type AuthenticityVerdict = 'Authentic' | 'Digitally Created' | 'AI-Generated' | 'Inconclusive';
export type FactCheckVerdict = 'Likely Accurate' | 'Possibly Inaccurate' | 'Unverifiable';
export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface FactCheckClaim {
  id: string;
  claim: string;
  verdict: FactCheckVerdict;
  explanation: string;
  confidence: number;
}

export interface AuthenticityResult {
  verdict: AuthenticityVerdict;
  confidence: number;
  details: string[]; // Bullet points of findings
  riskLevel: RiskLevel;
}

export interface AnalysisReport {
  id: string;
  timestamp: string;
  mediaType: MediaType;
  fileName: string;
  contentSummary: string; // "What the media shows"
  authenticity: AuthenticityResult;
  claims: FactCheckClaim[];
  overallConfidence: number;

  // New Fields
  analysisSource: string;
  evidence: string[]; // Keep for backward compatibility or summary

  // New Detailed Evidence Section
  evidenceAndProof: EvidenceProof;

  // Independent Content Accuracy Track
  contentAccuracy: ContentAccuracy;

  // New Engines
  kycVerification?: KYCVerificationResult;
  urlVerification?: URLVerificationResult;
}

export interface ContentAccuracy {
  overall_status: 'Accurate' | 'Partially Misleading' | 'Contains False Claims';
  reason: string;
}

export interface EvidenceProof {
  signals: string[]; // Concrete signals detected (visual, audio, metadata)
  inconsistencies: string[]; // Observable inconsistencies or confirmations
  methods: string[]; // References to verification methods used
  references: string[]; // External or public references
  limitations: string[]; // Explicit limitations
}

export interface KYCVerificationResult {
  status: 'Approved' | 'Rejected' | 'Needs Review';
  confidence: number;
  issues: string[];
  steps: {
    documentIntake: boolean;
    ocrValidation: boolean;
    qrVerification: boolean; // CRITICAL
    faceMatching: boolean;
    liveness: boolean;
    tamperingAnalysis: boolean;
    crossConsistency: boolean;
  };
}

export interface URLVerificationResult {
  risk_score: number;
  verdict: 'Safe' | 'Suspicious' | 'Highly Suspicious';
  reasons: string[];
  details: {
    domainAge: string;
    sslStatus: 'Valid' | 'Invalid' | 'Missing';
    redirects: number;
    ipRedirection: boolean;
    domainSimilarity: boolean; // Spoofing detected
  };
}

export interface AnalysisState {
  status: 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error';
  progress: number;
  currentStep?: string;
  report?: AnalysisReport;
  error?: string;
}
