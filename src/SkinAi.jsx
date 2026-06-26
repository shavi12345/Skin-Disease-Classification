import React, { useState, useRef } from "react";

const DISEASES = ["Melanoma", "Eczema", "Psoriasis", "Acne", "Vitiligo", "Rosacea", "Tinea"];
const DISEASE_COLORS = {
    Melanoma: "#f87171", Eczema: "#fb923c", Psoriasis: "#facc15",
    Acne: "#4ade80", Vitiligo: "#22d3ee", Rosacea: "#a78bfa", Tinea: "#f472b6"
};
const TREATMENTS = {
    Melanoma: ["Seek immediate dermatologist consultation — do not delay", "Avoid direct sunlight; apply SPF 50+ sunscreen daily", "Do not attempt to self-treat — this requires professional biopsy", "Document any changes in size, shape, or color of the lesion"],
    Eczema: ["Apply fragrance-free moisturizer daily, especially after bathing", "Avoid hot water — use lukewarm water for washing", "Wear loose, breathable cotton clothing", "Avoid scratching; use a cold compress to relieve itching", "Identify and avoid personal triggers (stress, certain foods, fabrics)"],
    Psoriasis: ["Use doctor-prescribed topical creams or corticosteroids", "Keep skin well-moisturized to prevent flaking", "Avoid triggers: stress, alcohol, smoking", "Consider phototherapy if prescribed by a dermatologist", "Gentle sun exposure may help, but avoid sunburn"],
    Acne: ["Use a salicylic acid or benzoyl peroxide face wash", "Avoid touching your face frequently", "Change pillowcases every 2-3 days", "Stay hydrated and reduce oily, processed food intake", "Do not pop or squeeze pimples — it causes scarring"],
    Vitiligo: ["Apply sunscreen on depigmented patches to prevent sunburn", "Consult a dermatologist about camouflage makeup or light therapy", "Avoid skin trauma — even minor injuries can trigger new patches", "Psychological support may be beneficial — consider counseling"],
    Rosacea: ["Apply SPF 30+ sunscreen every day", "Avoid triggers: spicy food, alcohol, hot beverages, extreme temperatures", "Use gentle, non-abrasive skincare products", "Consult a dermatologist for topical or oral medications"],
    Tinea: ["Apply antifungal cream (clotrimazole or terbinafine) as directed", "Keep the affected area clean and dry at all times", "Avoid sharing towels, clothing, or personal items", "Wear breathable footwear; change socks daily", "Complete the full course of treatment even if it looks better"],
};
const REFERRAL = {
    Melanoma: { urgent: true, text: "URGENT — Visit a dermatologist or oncologist immediately. Melanoma is potentially life-threatening and requires professional biopsy and diagnosis without delay." },
    Eczema: { urgent: false, text: "Schedule a dermatologist appointment within 1–2 weeks if symptoms persist or worsen. Prescription medications may be needed for moderate-to-severe cases." },
    Psoriasis: { urgent: false, text: "Consult a dermatologist within 2 weeks. Psoriasis is a chronic condition that benefits significantly from professional management and treatment plans." },
    Acne: { urgent: false, text: "If over-the-counter treatments haven't worked within 4–6 weeks, visit a dermatologist. Prescription retinoids or antibiotics may be appropriate." },
    Vitiligo: { urgent: false, text: "Schedule a dermatologist visit. While not medically dangerous, a professional can offer treatment options to slow progression and improve appearance." },
    Rosacea: { urgent: false, text: "Visit a dermatologist within 2–3 weeks. Rosacea is manageable with proper prescription treatment and lifestyle adjustments." },
    Tinea: { urgent: false, text: "If antifungal cream shows no improvement within 2–4 weeks, consult a doctor. Oral antifungals may be required for stubborn infections." },
};

const styles = {
    root: { fontFamily: "'DM Sans', sans-serif", background: "#070d1a", color: "#f1f5f9", minHeight: "100vh" },
    // NAV
    nav: { position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 40px", background: "rgba(7,13,26,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" },
    logo: { fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px", display: "flex", alignItems: "center", gap: 10 },
    logoDot: { width: 8, height: 8, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 12px #4ade80" },
    navLinks: { display: "flex", gap: 28, listStyle: "none" },
    navBtn: { background: "#4ade80", color: "#052e16", border: "none", padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: "pointer" },
    // PAGES
    page: { paddingTop: 80, minHeight: "100vh" },
    // HOME
    hero: { padding: "90px 40px 60px", textAlign: "center", position: "relative", overflow: "hidden" },
    heroBadge: { display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)", color: "#4ade80", fontSize: 12, padding: "6px 16px", borderRadius: 99, marginBottom: 24, letterSpacing: "0.5px" },
    statsBar: { display: "flex", justifyContent: "center", gap: 60, padding: "36px 40px", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", flexWrap: "wrap" },
    statNum: { fontFamily: "'Syne', sans-serif", fontSize: 30, fontWeight: 700, color: "#4ade80" },
    statLabel: { fontSize: 11, color: "#475569", marginTop: 4, letterSpacing: "0.5px" },
    section: { padding: "70px 40px", maxWidth: 1060, margin: "0 auto" },
    sectionLabel: { fontSize: 11, color: "#4ade80", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 10 },
    sectionTitle: { fontFamily: "'Syne', sans-serif", fontSize: 34, fontWeight: 700, letterSpacing: "-1px", marginBottom: 40, color: "#f1f5f9" },
    featuresGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 },
    featureCard: { background: "#0f1628", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 24, transition: "all 0.3s" },
    featureIcon: { width: 42, height: 42, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 14 },
    featureTitle: { fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 600, marginBottom: 6, color: "#f1f5f9" },
    featureDesc: { fontSize: 13, color: "#64748b", lineHeight: 1.6 },
    diseasesGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 },
    diseaseTag: { background: "#0f1628", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: "14px 16px", display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#94a3b8" },
    diseaseDot: { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
    stepsGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, marginTop: 40 },
    stepCard: { background: "#0f1628", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 24 },
    stepNum: { fontFamily: "'Syne', sans-serif", fontSize: 44, fontWeight: 800, color: "rgba(74,222,128,0.12)", lineHeight: 1, marginBottom: 10 },
    stepTitle: { fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 600, marginBottom: 6, color: "#f1f5f9" },
    stepDesc: { fontSize: 13, color: "#64748b", lineHeight: 1.6 },
    ctaSection: { padding: "80px 40px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.06)" },
    // UPLOAD
    uploadWrapper: { maxWidth: 680, margin: "0 auto", padding: "50px 40px" },
    uploadTitle: { fontFamily: "'Syne', sans-serif", fontSize: 30, fontWeight: 700, letterSpacing: "-1px", marginBottom: 6, color: "#f1f5f9" },
    uploadSub: { fontSize: 14, color: "#64748b", marginBottom: 32 },
    dropzone: { border: "1.5px dashed rgba(74,222,128,0.3)", borderRadius: 18, padding: "50px 32px", textAlign: "center", cursor: "pointer", background: "rgba(74,222,128,0.02)", marginBottom: 20, transition: "all 0.3s", position: "relative" },
    dropzoneActive: { borderColor: "#4ade80", background: "rgba(74,222,128,0.05)", boxShadow: "0 0 40px rgba(74,222,128,0.12)" },
    uploadIcon: { width: 60, height: 60, borderRadius: 14, background: "rgba(74,222,128,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 16px" },
    dropTitle: { fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 600, marginBottom: 6, color: "#f1f5f9" },
    dropSub: { fontSize: 13, color: "#64748b" },
    dropHint: { fontSize: 12, color: "#334155", marginTop: 6 },
    previewBox: { background: "#0f1628", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 16, marginBottom: 20, display: "flex", alignItems: "center", gap: 14 },
    previewImg: { width: 76, height: 76, borderRadius: 10, objectFit: "cover", border: "1px solid rgba(255,255,255,0.07)" },
    removeBtn: { background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.2)", color: "#f87171", padding: "6px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", marginLeft: "auto" },
    divider: { height: 1, background: "rgba(255,255,255,0.06)", margin: "24px 0" },
    subSection: { fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 600, marginBottom: 14, color: "#f1f5f9" },
    formRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 },
    formGroup: { marginBottom: 14 },
    formLabel: { fontSize: 12, color: "#64748b", marginBottom: 6, display: "block", letterSpacing: "0.3px" },
    formInput: { width: "100%", background: "#0f1628", border: "1px solid rgba(255,255,255,0.07)", color: "#f1f5f9", padding: "11px 14px", borderRadius: 10, fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: "none", boxSizing: "border-box" },
    areaPills: { display: "flex", flexWrap: "wrap", gap: 8 },
    areaPill: { background: "#0f1628", border: "1px solid rgba(255,255,255,0.07)", color: "#64748b", padding: "7px 16px", borderRadius: 99, fontSize: 13, cursor: "pointer", transition: "all 0.2s" },
    areaPillSelected: { background: "rgba(74,222,128,0.1)", borderColor: "rgba(74,222,128,0.35)", color: "#4ade80" },
    symptomsGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 },
    symptomCheck: { background: "#0f1628", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 8, padding: "10px 12px", display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, color: "#64748b", transition: "all 0.2s" },
    symptomSelected: { background: "rgba(74,222,128,0.08)", borderColor: "rgba(74,222,128,0.3)", color: "#4ade80" },
    checkBox: { width: 16, height: 16, borderRadius: 4, border: "1px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, flexShrink: 0 },
    checkBoxSelected: { background: "#4ade80", borderColor: "#4ade80", color: "#052e16" },
    analyzeBtn: { width: "100%", background: "linear-gradient(135deg,#4ade80,#22d3ee)", color: "#052e16", border: "none", padding: "15px", borderRadius: 12, fontSize: 16, fontWeight: 700, fontFamily: "'Syne', sans-serif", cursor: "pointer", marginTop: 24, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.3s" },
    analyzeBtnDisabled: { opacity: 0.35, cursor: "not-allowed" },
    // RESULT
    resultWrapper: { maxWidth: 780, margin: "0 auto", padding: "50px 40px" },
    resultHeaderRow: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 14 },
    resultTitle: { fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 700, letterSpacing: "-1px", marginBottom: 4, color: "#f1f5f9" },
    resultSub: { fontSize: 13, color: "#64748b" },
    newScanBtn: { background: "#0f1628", border: "1px solid rgba(255,255,255,0.07)", color: "#94a3b8", padding: "9px 18px", borderRadius: 10, fontSize: 13, fontFamily: "'DM Sans', sans-serif", cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap" },
    mainCard: { background: "#0f1628", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, overflow: "hidden", marginBottom: 14 },
    resultTop: { padding: "24px 28px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 },
    resultDiseaseName: { fontFamily: "'Syne', sans-serif", fontSize: 38, fontWeight: 800, letterSpacing: "-2px", marginBottom: 4 },
    resultBody: { padding: "24px 28px" },
    sevLabel: { fontSize: 11, color: "#334155", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 10 },
    sevTrack: { display: "flex", gap: 5, marginBottom: 8 },
    sevSeg: { flex: 1, height: 7, borderRadius: 4, background: "#111827" },
    sevLabels: { display: "flex", justifyContent: "space-between" },
    sevLbl: { fontSize: 11, color: "#475569" },
    resultGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 },
    infoCard: { background: "#070d1a", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: 16 },
    infoLabel: { fontSize: 10, color: "#334155", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 },
    infoValue: { fontSize: 14, color: "#94a3b8", lineHeight: 1.5 },
    treatmentCard: { background: "rgba(74,222,128,0.04)", border: "1px solid rgba(74,222,128,0.15)", borderRadius: 16, padding: 22, marginBottom: 12 },
    treatmentHeader: { display: "flex", alignItems: "center", gap: 10, marginBottom: 14 },
    treatmentIcon: { width: 36, height: 36, background: "rgba(74,222,128,0.1)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 },
    treatmentTitle: { fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 600, color: "#4ade80" },
    treatmentList: { listStyle: "none", display: "flex", flexDirection: "column", gap: 8 },
    treatmentItem: { display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: "#94a3b8", lineHeight: 1.6 },
    treatmentArrow: { color: "#4ade80", flexShrink: 0, marginTop: 1 },
    referralCard: { borderRadius: 16, padding: 20, display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 14 },
    referralUrgent: { background: "rgba(248,113,113,0.06)", border: "1px solid rgba(248,113,113,0.2)" },
    referralNormal: { background: "rgba(251,146,60,0.06)", border: "1px solid rgba(251,146,60,0.2)" },
    referralTitle: { fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 600, marginBottom: 6 },
    referralText: { fontSize: 13, color: "#94a3b8", lineHeight: 1.6 },
    disclaimer: { background: "#0f1628", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: 14, fontSize: 12, color: "#334155", textAlign: "center", lineHeight: 1.6 },
    // LOADING
    loadingOverlay: { position: "fixed", inset: 0, background: "rgba(7,13,26,0.97)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16, backdropFilter: "blur(10px)" },
    loadingText: { fontFamily: "'Syne', sans-serif", fontSize: 18, color: "#94a3b8" },
    loadingSub: { fontSize: 13, color: "#334155" },
    footer: { borderTop: "1px solid rgba(255,255,255,0.06)", padding: "32px 40px", textAlign: "center", color: "#334155", fontSize: 13 },
};

// ---- Components ----

function Spinner() {
    return (
        <svg width="56" height="56" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
            <circle cx="28" cy="28" r="24" fill="none" stroke="#4ade80" strokeWidth="4"
                strokeDasharray="150.796" strokeDashoffset="113" strokeLinecap="round"
                style={{ transformOrigin: "center", animation: "spin 0.9s linear infinite" }} />
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </svg>
    );
}

function ConfidenceRing({ pct }) {
    const r = 40, circ = 2 * Math.PI * r;
    const offset = circ - (pct / 100) * circ;
    return (
        <div style={{ position: "relative", width: 100, height: 100 }}>
            <svg width="100" height="100" viewBox="0 0 100 100" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                <circle cx="50" cy="50" r={r} fill="none" stroke="url(#cg)" strokeWidth="6"
                    strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" />
                <defs>
                    <linearGradient id="cg" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4ade80" />
                        <stop offset="100%" stopColor="#22d3ee" />
                    </linearGradient>
                </defs>
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 19, fontWeight: 700, color: "#4ade80", lineHeight: 1 }}>{pct}%</span>
                <span style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>confidence</span>
            </div>
        </div>
    );
}

// ---- Pages ----

function HomePage({ setPage }) {
    return (
        <div style={styles.page}>
            {/* Hero */}
            <div style={styles.hero}>
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 400, background: "radial-gradient(ellipse,rgba(74,222,128,0.1) 0%,rgba(34,211,238,0.05) 50%,transparent 70%)", pointerEvents: "none" }} />
                <div style={styles.heroBadge}>✦ AI-Powered Skin Disease Detection</div>
                <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(36px,5.5vw,66px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-2px", marginBottom: 22, background: "linear-gradient(135deg,#f1f5f9,#64748b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    Detect skin diseases<br /><span style={{ background: "linear-gradient(135deg,#4ade80,#22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>instantly with AI</span>
                </h1>
                <p style={{ fontSize: 17, color: "#64748b", maxWidth: 480, margin: "0 auto 36px", lineHeight: 1.7, fontWeight: 300 }}>
                    Upload a photo of your skin condition and get an instant AI-powered analysis — disease classification, severity assessment, and treatment recommendations.
                </p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                    <button onClick={() => setPage("upload")} style={{ ...styles.navBtn, padding: "13px 30px", fontSize: 15, borderRadius: 10, display: "flex", alignItems: "center", gap: 8 }}>📷 Start Diagnosis</button>
                    <button style={{ background: "transparent", color: "#64748b", border: "1px solid rgba(255,255,255,0.1)", padding: "13px 30px", borderRadius: 10, fontSize: 15, fontFamily: "'DM Sans',sans-serif", cursor: "pointer" }}>Learn More ↓</button>
                </div>
            </div>

            {/* Stats */}
            <div style={styles.statsBar}>
                {[["7+", "DISEASES DETECTED"], ["87%", "MODEL ACCURACY"], ["< 5s", "RESULT TIME"], ["Free", "ALWAYS"]].map(([n, l]) => (
                    <div key={l} style={{ textAlign: "center" }}>
                        <div style={styles.statNum}>{n}</div>
                        <div style={styles.statLabel}>{l}</div>
                    </div>
                ))}
            </div>

            {/* Features */}
            <div style={styles.section}>
                <div style={styles.sectionLabel}>● FEATURES</div>
                <div style={styles.sectionTitle}>Everything you need in one scan</div>
                <div style={styles.featuresGrid}>
                    {[
                        { icon: "🧠", color: "rgba(74,222,128,0.1)", title: "AI Classification", desc: "Our EfficientNetB0 deep learning model identifies 7 skin diseases with high accuracy from a single photo." },
                        { icon: "📊", color: "rgba(34,211,238,0.1)", title: "Severity Assessment", desc: "Not just what disease — but how serious it is. Mild, Moderate, or Severe classification helps you prioritize." },
                        { icon: "💊", color: "rgba(244,114,182,0.1)", title: "Treatment Guide", desc: "Get personalized home care tips, what to avoid, and clear guidance on when to see a dermatologist." },
                    ].map(f => (
                        <div key={f.title} style={styles.featureCard}>
                            <div style={{ ...styles.featureIcon, background: f.color }}>{f.icon}</div>
                            <div style={styles.featureTitle}>{f.title}</div>
                            <div style={styles.featureDesc}>{f.desc}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Diseases */}
            <div style={{ ...styles.section, paddingTop: 0 }}>
                <div style={styles.sectionLabel}>● SUPPORTED CONDITIONS</div>
                <div style={styles.sectionTitle}>Which diseases can we detect?</div>
                <div style={styles.diseasesGrid}>
                    {DISEASES.map(d => (
                        <div key={d} style={styles.diseaseTag}>
                            <div style={{ ...styles.diseaseDot, background: DISEASE_COLORS[d] }} />
                            {d}
                        </div>
                    ))}
                    <div style={styles.diseaseTag}>
                        <div style={{ ...styles.diseaseDot, background: "#475569" }} />
                        More coming...
                    </div>
                </div>
            </div>

            {/* How it works */}
            <div style={{ ...styles.section, background: "#0a1020", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", maxWidth: "100%", padding: "70px 40px" }}>
                <div style={{ maxWidth: 960, margin: "0 auto" }}>
                    <div style={styles.sectionLabel}>● HOW IT WORKS</div>
                    <div style={styles.sectionTitle}>3 simple steps</div>
                    <div style={styles.stepsGrid}>
                        {[
                            { n: "01", title: "Upload Your Photo", desc: "Take a clear, well-lit photo of your skin condition and upload it. JPG or PNG works fine." },
                            { n: "02", title: "AI Analyzes It", desc: "Our EfficientNet model processes your image in seconds and identifies the skin condition." },
                            { n: "03", title: "Get Your Report", desc: "Receive a full report: disease name, severity level, treatment tips, and specialist referral guidance." },
                        ].map(s => (
                            <div key={s.n} style={styles.stepCard}>
                                <div style={styles.stepNum}>{s.n}</div>
                                <div style={styles.stepTitle}>{s.title}</div>
                                <div style={styles.stepDesc}>{s.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div style={styles.ctaSection}>
                <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 36, fontWeight: 700, letterSpacing: "-1.5px", marginBottom: 14, color: "#f1f5f9" }}>Try it now — it's free</h2>
                <p style={{ fontSize: 16, color: "#64748b", marginBottom: 28 }}>No account required. No payment. Just upload and get results.</p>
                <button onClick={() => setPage("upload")} style={{ ...styles.navBtn, padding: "14px 32px", fontSize: 15, borderRadius: 10 }}>📷 Start Diagnosis →</button>
            </div>

            <footer style={styles.footer}>
                Made as a Final Year Project · SkinAI 2025 · <em>Not a substitute for professional medical advice</em>
            </footer>
        </div>
    );
}

function UploadPage({ setPage, setResult }) {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [dragOver, setDragOver] = useState(false);
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [duration, setDuration] = useState("");
    const [selectedAreas, setSelectedAreas] = useState([]);
    const [selectedSymptoms, setSelectedSymptoms] = useState([]);
    const [loading, setLoading] = useState(false);
    const inputRef = useRef();

    const AREAS = ["Face", "Neck", "Hand", "Arm", "Leg", "Back", "Chest", "Scalp"];
    const SYMPTOMS = ["Itching", "Redness", "Dry Skin", "Burning", "Swelling", "Peeling", "Blisters", "Pain", "Dark Patches"];

    const handleFile = (f) => {
        if (!f || !f.type.startsWith("image/")) return;
        setFile(f);
        const reader = new FileReader();
        reader.onload = e => setPreview(e.target.result);
        reader.readAsDataURL(f);
    };

    const toggleArea = (a) => setSelectedAreas(p => p.includes(a) ? p.filter(x => x !== a) : [...p, a]);
    const toggleSymptom = (s) => setSelectedSymptoms(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s]);

    const analyze = () => {
        setLoading(true);
        setTimeout(() => {
            // Simulate AI result (frontend only — backend connects in Phase 2)
            const picked = DISEASES[Math.floor(Math.random() * DISEASES.length)];
            const conf = Math.floor(Math.random() * 20) + 72;
            const sev = conf > 88 ? "Severe" : conf > 76 ? "Moderate" : "Mild";
            setResult({
                disease: picked, confidence: conf, severity: sev,
                areas: selectedAreas.length ? selectedAreas : ["Not specified"],
                symptoms: selectedSymptoms.length ? selectedSymptoms : ["Not specified"],
                duration: duration || "Not specified", age, gender, preview
            });
            setLoading(false);
            setPage("result");
        }, 3200);
    };

    return (
        <div style={styles.page}>
            {loading && (
                <div style={styles.loadingOverlay}>
                    <Spinner />
                    <div style={styles.loadingText}>Analyzing your image...</div>
                    <div style={styles.loadingSub}>AI model is processing — please wait a moment</div>
                </div>
            )}
            <div style={styles.uploadWrapper}>
                <div style={styles.uploadTitle}>Upload your image</div>
                <div style={styles.uploadSub}>Take a clear, well-lit photo for the best results — blurry images reduce accuracy</div>

                {/* Dropzone */}
                {!file ? (
                    <div
                        style={{ ...styles.dropzone, ...(dragOver ? styles.dropzoneActive : {}) }}
                        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
                        onClick={() => inputRef.current.click()}
                    >
                        <input ref={inputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => handleFile(e.target.files[0])} />
                        <div style={styles.uploadIcon}>📷</div>
                        <div style={styles.dropTitle}>Drop your photo here</div>
                        <div style={styles.dropSub}>or click to select from your gallery</div>
                        <div style={styles.dropHint}>JPG, PNG, WEBP · Max 5MB</div>
                    </div>
                ) : (
                    <div style={styles.previewBox}>
                        <img src={preview} alt="Uploaded skin" style={styles.previewImg} />
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 14, fontWeight: 500, color: "#f1f5f9", marginBottom: 4 }}>{file.name}</div>
                            <div style={{ fontSize: 12, color: "#475569" }}>{(file.size / 1024 / 1024).toFixed(1)} MB · Ready to analyze</div>
                        </div>
                        <button onClick={() => { setFile(null); setPreview(null); }} style={styles.removeBtn}>✕ Remove</button>
                    </div>
                )}

                <div style={styles.divider} />

                {/* Patient Info */}
                <div style={styles.subSection}>Patient Information</div>
                <div style={styles.formRow}>
                    <div>
                        <label style={styles.formLabel}>Age</label>
                        <input style={styles.formInput} type="number" placeholder="e.g. 25" value={age} onChange={e => setAge(e.target.value)} min="1" max="120" />
                    </div>
                    <div>
                        <label style={styles.formLabel}>Gender</label>
                        <select style={styles.formInput} value={gender} onChange={e => setGender(e.target.value)}>
                            <option value="">Select</option>
                            <option>Male</option><option>Female</option><option>Other</option>
                        </select>
                    </div>
                </div>

                {/* Body Area */}
                <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Affected Body Area</label>
                    <div style={styles.areaPills}>
                        {AREAS.map(a => (
                            <div key={a} onClick={() => toggleArea(a)}
                                style={{ ...styles.areaPill, ...(selectedAreas.includes(a) ? styles.areaPillSelected : {}) }}>
                                {a}
                            </div>
                        ))}
                    </div>
                </div>

                <div style={styles.divider} />

                {/* Symptoms */}
                <div style={styles.subSection}>Symptoms you are experiencing</div>
                <div style={styles.symptomsGrid}>
                    {SYMPTOMS.map(s => (
                        <div key={s} onClick={() => toggleSymptom(s)}
                            style={{ ...styles.symptomCheck, ...(selectedSymptoms.includes(s) ? styles.symptomSelected : {}) }}>
                            <div style={{ ...styles.checkBox, ...(selectedSymptoms.includes(s) ? styles.checkBoxSelected : {}) }}>✓</div>
                            {s}
                        </div>
                    ))}
                </div>

                <div style={styles.divider} />

                {/* Duration */}
                <div style={styles.formGroup}>
                    <label style={styles.formLabel}>How long have you had this condition?</label>
                    <select style={styles.formInput} value={duration} onChange={e => setDuration(e.target.value)}>
                        <option value="">Select duration</option>
                        <option>1–2 days</option><option>1 week</option>
                        <option>2–4 weeks</option><option>1–3 months</option><option>3+ months</option>
                    </select>
                </div>

                <button onClick={analyze} disabled={!file}
                    style={{ ...styles.analyzeBtn, ...(!file ? styles.analyzeBtnDisabled : {}) }}>
                    🔬 Analyze My Skin
                </button>
            </div>
        </div>
    );
}

function ResultPage({ result, setPage }) {
    if (!result) return (
        <div style={{ ...styles.page, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
            <div style={{ fontSize: 40 }}>🔬</div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, color: "#64748b" }}>No result yet</div>
            <button onClick={() => setPage("upload")} style={{ ...styles.navBtn, padding: "10px 24px" }}>Go to Diagnosis</button>
        </div>
    );

    const { disease, confidence, severity, areas, symptoms, duration, age, gender, preview } = result;
    const sevColors = { Mild: "#4ade80", Moderate: "#fb923c", Severe: "#f87171" };
    const sevActive = { Mild: [true, false, false], Moderate: [true, true, false], Severe: [true, true, true] };
    const ref = REFERRAL[disease];

    return (
        <div style={styles.page}>
            <div style={styles.resultWrapper}>
                <div style={styles.resultHeaderRow}>
                    <div>
                        <div style={styles.resultTitle}>Diagnosis Result</div>
                        <div style={styles.resultSub}>AI analysis complete · Just now</div>
                    </div>
                    <button onClick={() => setPage("upload")} style={styles.newScanBtn}>+ New Scan</button>
                </div>

                {/* Main Card */}
                <div style={styles.mainCard}>
                    <div style={styles.resultTop}>
                        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                            {preview && <img src={preview} alt="Scanned skin" style={{ width: 70, height: 70, borderRadius: 12, objectFit: "cover", border: "1px solid rgba(255,255,255,0.07)" }} />}
                            <div>
                                <div style={{ fontSize: 11, color: "#334155", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 6 }}>Detected Disease</div>
                                <div style={{ ...styles.resultDiseaseName, color: DISEASE_COLORS[disease] }}>{disease}</div>
                                <div style={{ fontSize: 13, color: "#475569" }}>Skin condition · AI-based detection</div>
                            </div>
                        </div>
                        <ConfidenceRing pct={confidence} />
                    </div>

                    <div style={styles.resultBody}>
                        {/* Severity */}
                        <div style={{ marginBottom: 24 }}>
                            <div style={styles.sevLabel}>Severity Level</div>
                            <div style={styles.sevTrack}>
                                {["Mild", "Moderate", "Severe"].map((s, i) => (
                                    <div key={s} style={{ ...styles.sevSeg, background: sevActive[severity][i] ? sevColors[severity] : "#111827" }} />
                                ))}
                            </div>
                            <div style={styles.sevLabels}>
                                {["Mild", "Moderate", "Severe"].map(s => (
                                    <span key={s} style={{ ...styles.sevLbl, ...(s === severity ? { color: sevColors[severity], fontWeight: 500 } : {}) }}>{s === severity ? `● ${s}` : s}</span>
                                ))}
                            </div>
                        </div>

                        {/* Info Grid */}
                        <div style={styles.resultGrid}>
                            <div style={styles.infoCard}><div style={styles.infoLabel}>Affected Area</div><div style={styles.infoValue}>{areas.join(", ")}</div></div>
                            <div style={styles.infoCard}><div style={styles.infoLabel}>Duration</div><div style={styles.infoValue}>{duration}</div></div>
                            <div style={styles.infoCard}><div style={styles.infoLabel}>Symptoms Reported</div><div style={styles.infoValue}>{symptoms.join(", ")}</div></div>
                            <div style={styles.infoCard}><div style={styles.infoLabel}>Patient</div><div style={styles.infoValue}>{age ? `${age} yrs` : "—"} {gender ? `· ${gender}` : ""}</div></div>
                        </div>
                    </div>
                </div>

                {/* Treatment */}
                <div style={styles.treatmentCard}>
                    <div style={styles.treatmentHeader}>
                        <div style={styles.treatmentIcon}>💊</div>
                        <div style={styles.treatmentTitle}>Recommended Treatment & Home Care</div>
                    </div>
                    <ul style={styles.treatmentList}>
                        {TREATMENTS[disease].map((t, i) => (
                            <li key={i} style={styles.treatmentItem}><span style={styles.treatmentArrow}>→</span>{t}</li>
                        ))}
                    </ul>
                </div>

                {/* Referral */}
                <div style={{ ...styles.referralCard, ...(ref.urgent ? styles.referralUrgent : styles.referralNormal) }}>
                    <div style={{ fontSize: 24, flexShrink: 0 }}>👨‍⚕️</div>
                    <div>
                        <div style={{ ...styles.referralTitle, color: ref.urgent ? "#f87171" : "#fb923c" }}>
                            {ref.urgent ? "⚠️ Urgent — See a Doctor Immediately" : "Doctor Referral Recommended"}
                        </div>
                        <div style={styles.referralText}>{ref.text}</div>
                    </div>
                </div>

                {/* Disclaimer */}
                <div style={styles.disclaimer}>
                    ⚠️ This tool is for educational purposes only and does not constitute professional medical advice. Always consult a qualified dermatologist for an accurate diagnosis and treatment plan.
                </div>
            </div>
        </div>
    );
}

// ---- Main App ----
export default function App() {
    const [page, setPage] = useState("home");
    const [result, setResult] = useState(null);

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        body { background:#070d1a; }
        select option { background:#0f1628; }
        button:focus { outline:none; }
        input:focus { outline:none; border-color:rgba(74,222,128,0.4) !important; }
        select:focus { outline:none; border-color:rgba(74,222,128,0.4) !important; }
        ::-webkit-scrollbar { width:6px; }
        ::-webkit-scrollbar-track { background:#070d1a; }
        ::-webkit-scrollbar-thumb { background:#1e293b; border-radius:3px; }
      `}</style>

            <div style={styles.root}>
                {/* Nav */}
                <nav style={styles.nav}>
                    <div style={styles.logo}>
                        <div style={styles.logoDot} />
                        SkinAI
                    </div>
                    <ul style={styles.navLinks}>
                        {["home", "upload", "result"].map(p => (
                            <li key={p}>
                                <a onClick={() => setPage(p)} style={{ fontSize: 13, color: page === p ? "#f1f5f9" : "#475569", cursor: "pointer", textDecoration: "none", textTransform: "capitalize", fontFamily: "'DM Sans',sans-serif" }}>
                                    {p === "upload" ? "Diagnose" : p.charAt(0).toUpperCase() + p.slice(1)}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <button onClick={() => setPage("upload")} style={styles.navBtn}>Try Free →</button>
                </nav>

                {page === "home" && <HomePage setPage={setPage} />}
                {page === "upload" && <UploadPage setPage={setPage} setResult={setResult} />}
                {page === "result" && <ResultPage result={result} setPage={setPage} />}
            </div>
        </>
    );
}