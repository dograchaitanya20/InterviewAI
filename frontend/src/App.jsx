import { useState } from "react";
import Header from "./components/Header";
import InterviewForm from "./components/CodeEditor";
import EvaluationOutput from "./components/ReviewOutput";
import CandidateHistory from "./components/HistoryPanel";
import "./App.css";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/review`;

export default function App() {
  const [question, setQuestion] = useState("");
  const [approach, setApproach] = useState("");
  const [code, setCode] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeHistoryIdx, setActiveHistoryIdx] = useState(-1);

  const submitEvaluation = async () => {
    if (!question.trim()) {
      setError("Please enter the interview question.");
      return;
    }
    if (!approach.trim()) {
      setError("Please record or type the candidate's approach.");
      return;
    }

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: question.trim(),
          approach: approach.trim(),
          code: code.trim(),
          candidateName: candidateName.trim() || "Candidate",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to evaluate");
      }

      setResult(data.review || "No evaluation generated");

      const now = new Date();
      const timestamp = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setHistory((prev) => [
        {
          candidateName: candidateName.trim() || "Candidate",
          question,
          approach,
          code,
          review: data.review,
          timestamp,
        },
        ...prev,
      ]);
      setActiveHistoryIdx(0);
    } catch (err) {
      console.error(err);
      setError(err.message || "Error evaluating candidate. Is the backend running?");
    }

    setLoading(false);
  };

  const handleHistorySelect = (idx) => {
    const item = history[idx];
    setQuestion(item.question);
    setApproach(item.approach);
    setCode(item.code);
    setCandidateName(item.candidateName);
    setResult(item.review);
    setActiveHistoryIdx(idx);
    setError(null);
  };

  const handleNewCandidate = () => {
    setCandidateName("");
    setQuestion("");
    setApproach("");
    setCode("");
    setResult(null);
    setError(null);
    setActiveHistoryIdx(-1);
  };

  return (
    <div className="app-wrapper">
      <div className="bg-glow glow-1" />
      <div className="bg-glow glow-2" />
      <div className="bg-glow glow-3" />

      <Header />

      <main className="main-content">
        <div className="layout-grid">
          {/* Left Column: Interview Form */}
          <div className="left-column">
            <InterviewForm
              question={question}
              setQuestion={setQuestion}
              approach={approach}
              setApproach={setApproach}
              code={code}
              setCode={setCode}
              candidateName={candidateName}
              setCandidateName={setCandidateName}
              loading={loading}
            />

            {error && (
              <div className="error-banner fade-in" role="alert">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <div className="action-bar">
              <button
                onClick={submitEvaluation}
                disabled={loading || !question.trim() || !approach.trim()}
                className="btn-primary"
                id="evaluate-btn"
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    Evaluating...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    Evaluate Candidate
                  </>
                )}
              </button>
              <button
                onClick={handleNewCandidate}
                className="btn-secondary"
                id="new-candidate-btn"
                disabled={loading}
              >
                + New Candidate
              </button>
            </div>

            <div className="history-mobile">
              <CandidateHistory
                history={history}
                onSelect={handleHistorySelect}
                activeIndex={activeHistoryIdx}
              />
            </div>
          </div>

          {/* Right Column: Output + History */}
          <div className="right-column">
            <EvaluationOutput
              result={result}
              loading={loading}
              candidateName={candidateName || "Candidate"}
            />

            <div className="history-desktop">
              <CandidateHistory
                history={history}
                onSelect={handleHistorySelect}
                activeIndex={activeHistoryIdx}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>InterviewAI • Built with React • Express • Groq LLM</p>
      </footer>
    </div>
  );
}
