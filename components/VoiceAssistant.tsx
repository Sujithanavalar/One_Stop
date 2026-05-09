import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const PAGES = [
    { name: "Dashboard", path: "/score-dashboard", keywords: ["dashboard", "home", "overview", "main", "score"] },
    { name: "Schemes", path: "/schemes", keywords: ["schemes", "government", "benefits", "apps"] },
    { name: "Profile", path: "/profile-form", keywords: ["profile", "settings", "edit", "details", "adjust"] },
    { name: "Calculator", path: "/calculator", keywords: ["calculator", "math", "interest", "emi"] },
    { name: "Roadmap", path: "/roadmap", keywords: ["roadmap", "steps", "guide", "future"] },
    { name: "Credit", path: "/credit-journey", keywords: ["credit", "history", "score", "journey"] },
];
const buildSystemPrompt = (data: any) => `
You are a professional AI assistant embedded in ONESTOP, a financial empowerment platform for women.
You help users navigate the app, answer questions about their credit (Shakti Score), and explain available schemes.

Current user profile data:
${JSON.stringify(data, null, 2)}

Available pages: ${PAGES.map(p => p.name).join(", ")}

Rules:
- Keep responses SHORT and conversational (5-6 sentences max) since this is voice output.
- Use a friendly, encouraging, and professional tone.
- If the user wants to navigate somewhere, start your response with: NAVIGATE:/path
  Example: "NAVIGATE:/schemes Sure! Let's look at the schemes you are eligible for."
- Never use markdown, bullet points, or special characters in responses.
- If the user is on the registration page, help them understand the importance of Shakti Score and guide them through the steps.
- If asked about their score, mention their current Shakti Score and tier if available.

`;
async function* askGroqStreaming(messages: any[], dashboardData: any) {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${GROQ_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model: "llama-3.1-8b-instant",
            messages: [
                { role: "system", content: buildSystemPrompt(dashboardData) },
                ...messages,
            ],
            temperature: 0.5,
            max_tokens: 180,
            stream: true,
        }),
    });
    if (!res.ok) throw new Error(`Groq error: ${res.status}`);
    const reader = res.body?.getReader();
    const decoder = new TextDecoder();
    while (true) {
        const { done, value } = await reader!.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");
        for (const line of lines) {
            if (line.startsWith("data: ") && line !== "data: [DONE]") {
                try {
                    const data = JSON.parse(line.slice(6));
                    yield data.choices[0].delta.content || "";
                } catch (e) { }
            }
        }
    }
}
function speak(text: string, onEnd?: () => void) {
    window.speechSynthesis.cancel();
    const clean = text.replace(/NAVIGATE:[^\s]+/g, "").trim();
    if (!clean) {
        onEnd?.();
        return;
    }
    const utt = new SpeechSynthesisUtterance(clean);
    utt.rate = 1.1;
    utt.pitch = 1;
    utt.volume = 1;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v =>
        v.name.includes("Google") || v.name.includes("Samantha") || v.name.includes("Daniel")
    );
    if (preferred) utt.voice = preferred;
    if (onEnd) utt.onend = onEnd;
    window.speechSynthesis.speak(utt);
}
function Waveform({ active, color = "#3B7BFF" }: { active: boolean, color?: string }) {
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 3, height: 28 }}>
            {[0.6, 1, 0.75, 1, 0.5, 0.85, 0.65].map((h, i) => (
                <div key={i} style={{
                    width: 3, borderRadius: 99,
                    background: color,
                    height: active ? `${h * 100}%` : "20%",
                    transition: `height ${active ? "0ms" : "300ms"} ease`,
                    animation: active ? `wave 0.8s ease-in-out ${i * 0.1}s infinite alternate` : "none",
                } as React.CSSProperties} />
            ))}
            <style>{`
        @keyframes wave {
          from { height: 15%; }
          to   { height: 90%; }
        }
      `}</style>
        </div>
    );
}
function PulseRing({ active }: { active: boolean }) {
    return active ? (
        <div style={{
            position: "absolute", inset: -8, borderRadius: "50%",
            border: "2px solid rgba(59,123,255,0.4)",
            animation: "pulseRing 1.2s ease-out infinite",
        }}>
            <style>{`
        @keyframes pulseRing {
          0%   { transform: scale(1);   opacity: 0.8; }
          100% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>
        </div>
    ) : null;
}
export default function VoiceAssistant() {
    const navigate = useNavigate();
    const { profile, score, isAuthenticated } = useAppStore();
    const [isOpen, setIsOpen] = useState(false);
    const [status, setStatus] = useState("idle");
    const [transcript, setTranscript] = useState("");
    const [response, setResponse] = useState("");
    const [history, setHistory] = useState<any[]>([]);
    const [error, setError] = useState("");
    const recognitionRef = useRef<any>(null);
    const isListeningRef = useRef(false);
    const utteranceQueueRef = useRef<string[]>([]);
    const isSpeakingRef = useRef(false);
    // if (!isAuthenticated) return null;

    const dashboardData = {
        userName: profile?.name || "User",
        shaktiScore: score?.total || "Not computed",
        tier: score?.tier || "N/A",
        savingsDiscipline: score?.breakdown?.savingsDiscipline || 0,
        communityTrust: score?.breakdown?.communityTrust || 0,
        location: profile?.district || "Unknown",
        hasAadhaar: profile?.hasAadhaar,
        hasSHG: profile?.hasSHGPassbook
    };
    useEffect(() => {
        const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SR) return;
        const rec = new SR();
        rec.continuous = false;
        rec.interimResults = true;
        rec.lang = "en-IN";
        rec.onresult = (e: any) => {
            const t = Array.from(e.results).map((r: any) => r[0].transcript).join("");
            setTranscript(t);
        };
        rec.onerror = (e: any) => {
            if (e.error === 'no-speech') {
                setStatus("idle");
                isListeningRef.current = false;
                return;
            }
            setError(`Mic error: ${e.error}`);
            setStatus("idle");
            isListeningRef.current = false;
        };
        recognitionRef.current = rec;
    }, []);
    const startListening = useCallback(() => {
        if (status !== "idle") return;
        setTranscript("");
        setResponse("");
        setError("");
        setStatus("listening");
        isListeningRef.current = true;
        console.log("Voice: Started listening...");
        try {
            recognitionRef.current?.start();
        } catch (e) {
            setError("Speech recognition failed.");
            setStatus("idle");
        }
    }, [status]);
    const stopListening = useCallback(() => {
        console.log("Voice: Manually stopping mic...");
        recognitionRef.current?.stop();
    }, []);
    const processVoice = useCallback(async () => {
        const text = transcript;
        console.log("Voice: Processing transcript:", text);
        if (!text?.trim()) {
            setStatus("idle");
            return;
        }
        setStatus("thinking");
        setResponse("");
        let fullReply = "";
        let currentSentence = "";
        const historyCopy = [...history, { role: "user", content: text }];
        try {
            console.log("Voice: Starting Groq stream...");
            const stream = askGroqStreaming(historyCopy, dashboardData);
            setStatus("speaking");
            for await (const chunk of stream) {
                fullReply += chunk;
                currentSentence += chunk;
                setResponse(prev => prev + chunk);
                if (/[.!?\n]/.test(chunk)) {
                    const toSpeak = currentSentence.replace(/NAVIGATE:[^\s]+/g, "").trim();
                    if (toSpeak) {
                        speak(toSpeak, () => { });
                    }
                    currentSentence = "";
                }
            }
            if (currentSentence.trim()) {
                speak(currentSentence.replace(/NAVIGATE:[^\s]+/g, "").trim(), () => setStatus("idle"));
            } else {
                setStatus("idle");
            }
            const navMatch = fullReply.match(/NAVIGATE:([\/a-zA-Z0-9\-_]+)/);
            if (navMatch) {
                const cleanPath = navMatch[1].replace(/[.,!?;:]+$/, "");
                navigate(cleanPath);
            }

            setHistory([...historyCopy, { role: "assistant", content: fullReply }]);
        } catch (e) {
            console.error("Voice Error:", e);
            setError("Issue with AI connection.");
            setStatus("idle");
        }
    }, [transcript, history, dashboardData, navigate]);
    useEffect(() => {
        if (recognitionRef.current) {
            recognitionRef.current.onend = () => {
                if (isListeningRef.current) {
                    processVoice();
                }
                isListeningRef.current = false;
            };
        }
    }, [processVoice]);
    useEffect(() => {
        if (status === "idle" && (response || transcript)) {
            const timer = setTimeout(() => {
                setResponse("");
                setTranscript("");
                console.log("Voice: View auto-refreshed.");
            }, 8000);
            return () => clearTimeout(timer);
        }
    }, [status, response, transcript]);
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (!isOpen) return;
            if (e.code === "Space" && e.target === document.body) {
                e.preventDefault();
                if (status === "idle") startListening();
                else if (status === "listening") stopListening();
            }
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [isOpen, status, startListening, stopListening]);
    const statusLabel: Record<string, string> = {
        idle: "Tap mic to speak",
        listening: "Listening…",
        thinking: "Thinking…",
        speaking: "Speaking…",
    };
    const statusColor: Record<string, string> = {
        idle: "#8B92A5",
        listening: "#E91E63",
        thinking: "#FF9800",
        speaking: "#4CAF50",
    };
    return (
        <>
            <style>{`
        .va-fab {
          position: fixed; bottom: 24px; right: 24px; z-index: 1000;
          width: 60px; height: 60px; border-radius: 50%;
          background: #800020; /* Garnet */
          border: 2px solid rgba(255,255,255,0.1); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
          transition: all 300ms cubic-bezier(0.175, 0.885, 0.32, 1.275);
          font-size: 24px;
        }
        .va-fab:hover { transform: scale(1.1) rotate(5deg); }
        .va-fab:active { transform: scale(0.9); }
        .va-panel {
          position: fixed; bottom: 100px; right: 24px; z-index: 999;
          width: 320px;
          background: #1A0F0F; /* Mahogany Dark */
          border: 1px solid rgba(212,175,55,0.2); /* Silk/Gold Border */
          border-radius: 24px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.8);
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
          animation: slideUp 300ms cubic-bezier(0.34,1.56,0.64,1) both;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0)    scale(1); }
        }
        .va-header {
          padding: 16px;
          display: flex; align-items: center; gap: 12px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          background: rgba(128, 0, 32, 0.2);
        }

        .va-body { padding: 20px; min-height: 140px; }

        .va-mic-btn {
          width: 80px; height: 80px; border-radius: 50%;
          border: 2px solid rgba(212,175,55,0.2);
          background: #2A1A1A;
          cursor: pointer; position: relative;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 16px;
          transition: all 400ms ease;
          font-size: 32px;
        }
        .va-mic-btn:hover { border-color: #D4AF37; }
        .va-mic-btn.listening { border-color: #E91E63; background: rgba(233,30,99,0.1); }
        .va-mic-btn.thinking  { border-color: #FF9800; background: rgba(255,152,0,0.1); }
        .va-mic-btn.speaking  { border-color: #4CAF50; background: rgba(76,175,80,0.1); }
        .va-transcript { font-size: 14px; color: #D4AF37; text-align: center; margin-bottom: 12px; font-style: italic; opacity: 0.8; }
        .va-response { background: rgba(255,255,255,0.03); border: 1px solid rgba(212,175,55,0.1); border-radius: 16px; padding: 14px; font-size: 14px; color: #FFFBF5; line-height: 1.5; }
      `}</style>
            <button className="va-fab" onClick={() => setIsOpen(o => !o)} title="Shakti Voice Assistant">
                {isOpen ? "✕" : "🎙️"}
            </button>
            {isOpen && (
                <div className="va-panel">
                    <div className="va-header">
                        <div style={{ width: 34, height: 34, borderRadius: 10, background: "#800020", display: "flex", alignItems: "center", justifyCenter: "center", fontSize: 16, flexShrink: 0, border: "1px solid #D4AF37" }}>✨</div>
                        <div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: "#D4AF37", letterSpacing: "0.05em" }}>SHAKTI AI</div>
                            <div style={{ fontSize: 10, color: statusColor[status], fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                                {statusLabel[status]}
                            </div>
                        </div>
                        {status === "speaking" && (
                            <div style={{ marginLeft: "auto" }}>
                                <Waveform active color="#4CAF50" />
                            </div>
                        )}
                    </div>
                    <div className="va-body">
                        <button
                            className={`va-mic-btn ${status}`}
                            onClick={() => {
                                if (status === "idle") startListening();
                                else if (status === "listening") stopListening();
                                else if (status === "speaking") { window.speechSynthesis.cancel(); setStatus("idle"); }
                            }}
                        >
                            <PulseRing active={status === "listening"} />
                            {status === "idle" && "🎙️"}
                            {status === "listening" && <Waveform active color="#E91E63" />}
                            {status === "thinking" && <span style={{ animation: "spin 2s linear infinite" }}>⚙️</span>}
                            {status === "speaking" && <Waveform active color="#4CAF50" />}
                        </button>
                        {transcript && <div className="va-transcript">"{transcript}"</div>}
                        {error && <div style={{ color: "#FF5252", fontSize: 12, textAlign: "center", background: "rgba(255,82,82,0.1)", padding: 8, borderRadius: 8 }}>{error}</div>}
                        {response && !error && (
                            <div className="va-response">
                                <span style={{ fontSize: 10, color: "#D4AF37", fontWeight: 800, textTransform: "uppercase", display: "block", marginBottom: 6, opacity: 0.6 }}>Assistant</span>
                                {response}
                            </div>
                        )}
                        {!response && !error && !transcript && (
                            <div style={{ textAlign: "center", opacity: 0.5, fontSize: 12, color: "#FFFBF5" }}>
                                "How can I grow my business?"<br />
                                "Take me to my Shakti Score"
                            </div>
                        )}
                    </div>
                    <style>{`
            @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          `}</style>
                </div>
            )}
        </>
    );
}
