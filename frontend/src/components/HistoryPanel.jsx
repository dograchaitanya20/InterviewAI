function extractRating(text) {
    const patterns = [
        /Rating:\s*(\d+(?:\.\d+)?)\s*\/\s*5/i,
        /(\d+(?:\.\d+)?)\s*\/\s*5/,
        /(\d+(?:\.\d+)?)\s*out\s*of\s*5/i,
    ];
    for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
            const r = parseFloat(match[1]);
            if (r >= 1 && r <= 5) return r;
        }
    }
    return null;
}

export default function CandidateHistory({ history, onSelect, activeIndex }) {
    if (history.length === 0) return null;

    return (
        <div className="history-panel">
            <div className="history-header">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span>Candidates ({history.length})</span>
            </div>
            <div className="history-list">
                {history.map((item, idx) => {
                    const rating = extractRating(item.review || "");
                    const ratingColor =
                        rating >= 4 ? "#22c55e" :
                            rating >= 3 ? "#eab308" :
                                rating >= 2 ? "#f97316" : "#ef4444";

                    return (
                        <button
                            key={idx}
                            className={`history-item ${idx === activeIndex ? "active" : ""}`}
                            onClick={() => onSelect(idx)}
                            title={item.question}
                        >
                            <div className="history-item-top">
                                <span className="history-name">{item.candidateName}</span>
                                {rating !== null && (
                                    <span className="history-rating" style={{ color: ratingColor }}>
                                        ★ {rating}/5
                                    </span>
                                )}
                            </div>
                            <div className="history-item-bottom">
                                <span className="history-question">
                                    {item.question.substring(0, 60)}{item.question.length > 60 ? "..." : ""}
                                </span>
                                <span className="history-time">{item.timestamp}</span>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
