import { useState, useRef, useEffect } from "react";

export default function InterviewForm({
    question,
    setQuestion,
    approach,
    setApproach,
    code,
    setCode,
    candidateName,
    setCandidateName,
    loading,
}) {
    const [listening, setListening] = useState(false);
    const recognitionRef = useRef(null);
    const keepListeningRef = useRef(false);

    const createOrGetRecognition = () => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Speech recognition is not supported in this browser. Please use Chrome.");
            return null;
        }

        if (!recognitionRef.current) {
            const recognition = new SpeechRecognition();
            recognition.lang = "en-US";
            recognition.continuous = true;
            recognition.interimResults = true;

            recognition.onstart = () => setListening(true);

            recognition.onresult = (event) => {
                let fullTranscript = "";
                for (let i = 0; i < event.results.length; i++) {
                    fullTranscript += event.results[i][0].transcript + " ";
                }
                setApproach(fullTranscript.trim());
            };

            recognition.onerror = (e) => {
                console.error("Speech recognition error:", e.error);
                setListening(false);
                keepListeningRef.current = false;
            };

            recognition.onend = () => {
                setListening(false);
                if (keepListeningRef.current) {
                    try {
                        recognition.start();
                    } catch (e) {
                        console.error("Restart error:", e);
                    }
                }
            };

            recognitionRef.current = recognition;
        }

        return recognitionRef.current;
    };

    const toggleListening = () => {
        const recognition = createOrGetRecognition();
        if (!recognition) return;

        if (listening) {
            keepListeningRef.current = false;
            recognition.stop();
        } else {
            keepListeningRef.current = true;
            recognition.start();
        }
    };

    useEffect(() => {
        return () => {
            keepListeningRef.current = false;
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

    const [showCode, setShowCode] = useState(false);

    return (
        <div className="interview-form">
            {/* Candidate Name */}
            <div className="form-group">
                <label className="form-label" htmlFor="candidate-name">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    Candidate Name
                </label>
                <input
                    id="candidate-name"
                    type="text"
                    className="form-input"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="Enter candidate name..."
                    disabled={loading}
                />
            </div>

            {/* Interview Question */}
            <div className="form-group">
                <label className="form-label" htmlFor="interview-question">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                    Interview Question
                </label>
                <textarea
                    id="interview-question"
                    className="form-textarea"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="E.g., 'Given an array of integers, find two numbers that add up to a target sum...'"
                    rows={3}
                    disabled={loading}
                />
            </div>

            {/* Voice Capture */}
            <div className="form-group">
                <label className="form-label">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                        <line x1="12" y1="19" x2="12" y2="23" />
                        <line x1="8" y1="23" x2="16" y2="23" />
                    </svg>
                    Candidate's Approach
                    <span className="label-hint">(voice or type)</span>
                </label>

                <div className={`voice-capture-area ${listening ? "listening" : ""}`}>
                    <button
                        type="button"
                        onClick={toggleListening}
                        disabled={loading}
                        className={`voice-btn ${listening ? "active" : ""}`}
                        id="voice-capture-btn"
                    >
                        <div className={`mic-icon ${listening ? "pulsing" : ""}`}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                <line x1="12" y1="19" x2="12" y2="23" />
                                <line x1="8" y1="23" x2="16" y2="23" />
                            </svg>
                        </div>
                        <span>{listening ? "Listening... Click to Stop" : "Click to Start Recording"}</span>
                    </button>

                    {listening && (
                        <div className="listening-indicator">
                            <span className="pulse-bar" />
                            <span className="pulse-bar" />
                            <span className="pulse-bar" />
                            <span className="pulse-bar" />
                            <span className="pulse-bar" />
                        </div>
                    )}
                </div>

                <textarea
                    id="approach-text"
                    className="form-textarea approach-textarea"
                    value={approach}
                    onChange={(e) => setApproach(e.target.value)}
                    placeholder="Candidate's spoken approach will appear here. You can also type or edit manually..."
                    rows={5}
                    disabled={loading}
                />
                {approach && (
                    <div className="word-count">
                        {approach.split(/\s+/).filter(Boolean).length} words
                    </div>
                )}
            </div>

            {/* Optional Code */}
            <div className="form-group">
                <button
                    type="button"
                    className="toggle-code-btn"
                    onClick={() => setShowCode(!showCode)}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                    </svg>
                    {showCode ? "Hide Code / Notes" : "Add Code / Notes (Optional)"}
                    <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        style={{ transform: showCode ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}
                    >
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </button>

                {showCode && (
                    <textarea
                        id="code-notes"
                        className="form-textarea code-textarea"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Paste the candidate's code or your notes here..."
                        rows={6}
                        disabled={loading}
                        spellCheck={false}
                    />
                )}
            </div>
        </div>
    );
}
