VERACITY: AN AI PLATFORM TO VERIFY THE MEDIAS

Problem Statement
•	Deepfakes, AI-generated media, fake identities, and cloned voices have made digital content unreliable.
•	Today’s users and platforms lack a simple, transparent, and explainable way to verify authenticity, enabling fraud, misinformation, and impersonation at scale.
Users & Context
Veracity is built for:
•	Everyday internet users.
•	Platforms handling user-generated content.
•	Businesses performing identity and media verification.
•	Organizations combating fraud and misinformation.
Used across dating apps and matrimonial sites, auditions, social media and education.

Solution Overview
The Veracity Engine follows a modular, explainable verification pipeline designed to analyze digital media and online content in a transparent and trustworthy way.

1. User / Client
The process begins when a user uploads media (image, video, audio) or submits a URL through the Veracity website or browser extension.
2. Input Interface (Media / URL Upload)
This layer securely receives user inputs and validates file types, URLs, and sources before analysis begins.
3. Parallel Verification Modules
Once the input is accepted, it is analyzed simultaneously across multiple independent verification engines:
Metadata Inspection
Examines file metadata such as timestamps, device details, geolocation, and editing history to detect inconsistencies or tampering.
Deepfake Detection
Identifies signs of AI-generated or manipulated media, including facial inconsistencies, visual artifacts, audio synthesis patterns, and frame anomalies.
URL Verification
Validates linked content by checking domain credibility, source reputation, redirections, and known scam or misinformation indicators.
Content Cross-Reference
Extracts claims from the media (spoken words, on-screen text, visuals) and verifies them against real-world facts, timelines, and trusted knowledge sources.
4. Trust Scoring Logic
Results from all verification modules are combined using Veracity’s trust scoring logic to calculate an overall authenticity and accuracy score. This ensures that media can be identified as authentic yet misleading, or manipulated but factually irrelevant.
5. Verification Report
The final output is a clear, explainable verification report that includes:
Media authenticity verdict
Content accuracy assessment
Confidence scores
Key findings and reasoning
6. User Feedback Loop
The verification report is delivered back to the user, enabling informed decisions before trusting or sharing the content. The system is designed to empower users—not dictate absolute truth.

Models & Data
•	Simulation Engine: Veracity uses a custom deterministic `mockEngine` that generates analysis results based on file properties (name size, hash) to simulate real-world forensic outcomes without heavy GPU requirements.
•	Heuristics
•	Deepfake Detection Simulates Error Level Analysis (ELA) and Frequency Domain analysis.
•	URL Safety: Uses Levenshtein distance for domain spoofing detection (e.g., `uidai-gov.in` vs uidai.gov.in).
•	Data Privacy: All analysis is performed client-side or mocked; no user data acts as training data.

Setup & Run
•	git clone https://github.com/your-username/veracity.git
•	cd veracity
•	npm install
•	npm run dev
•	Open: http://localhost:3001

Evaluation & Guardrails
•	Multi-model verification to reduce false positives.
•	Confidence thresholds and uncertainty labelling.
•	No black-box decisions — explainable indicators shown.
•	Bias and hallucination mitigated via cross-checks.
•	Outputs are risk assessments, not blind claims.

Known Limitations
•	Extremely advanced deepfakes may evade detection.
•	Low-quality media reduces accuracy.
•	Results are probabilistic, not legal proof.

Team Name:- Team Vanquisher
•	Team Member 1 - Abhinav Pandey
Github Id:- https://github.com/abhinavsawarn
•	Team Member 2- Varsha Nayak
Github Id:- https://github.com/nayakvarsha
Collabrations: It’s a collaboration of both the team members.


