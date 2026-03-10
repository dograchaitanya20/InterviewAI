import { useState } from "react";

function SkeletonLoader() {
    return (
        <div className="skeleton-container" aria-label="Evaluating candidate...">
            <div className="skeleton-header" />
            <div className="skeleton-line w80" />
            <div className="skeleton-line w60" />
            <div className="skeleton-spacer" />
            <div className="skeleton-header short" />
            <div className="skeleton-line w90" />
            <div className="skeleton-line w70" />
            <div className="skeleton-line w50" />
            <div className="skeleton-spacer" />
            <div className="skeleton-header" />
            <div className="skeleton-line w85" />
            <div className="skeleton-line w65" />
        </div>
    );
}

function extractRating(text) {
    // Look for patterns like "Rating: 4/5", "4.5/5", "⭐ Overall Rating: 3/5"
    const patterns = [
        /Rating:\s*(\d+(?:\.\d+)?)\s*\/\s*5/i,
        /(\d+(?:\.\d+)?)\s*\/\s*5/,
        /(\d+(?:\.\d+)?)\s*out\s*of\s*5/i,
    ];

    for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
            const rating = parseFloat(match[1]);
            if (rating >= 1 && rating <= 5) return rating;
        }
    }
    return null;
}

function StarRating({ rating }) {
    if (rating === null) return null;

    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.25 && rating % 1 < 0.75;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

    const ratingColor =
        rating >= 4 ? "#22c55e" :
            rating >= 3 ? "#eab308" :
                rating >= 2 ? "#f97316" : "#ef4444";

    return (
        <div className="star-rating-display">
            <div className="star-rating-number" style={{ color: ratingColor }}>
                {rating}
            </div>
            <div className="star-rating-stars">
                {Array.from({ length: fullStars }, (_, i) => (
                    <span key={`full-${i}`} className="star full" style={{ color: ratingColor }}>★</span>
                ))}
                {hasHalf && <span className="star half" style={{ color: ratingColor }}>★</span>}
                {Array.from({ length: emptyStars }, (_, i) => (
                    <span key={`empty-${i}`} className="star empty">★</span>
                ))}
            </div>
            <div className="star-rating-label" style={{ color: ratingColor }}>
                {rating >= 4.5 ? "Excellent" :
                    rating >= 3.5 ? "Good" :
                        rating >= 2.5 ? "Average" :
                            rating >= 1.5 ? "Below Average" : "Poor"}
            </div>
        </div>
    );
}

function formatReview(text) {
    const lines = text.split("\n");
    let html = "";
    let inCodeBlock = false;

    for (const line of lines) {
        if (line.trim().startsWith("```")) {
            if (inCodeBlock) {
                html += "</code></pre>";
                inCodeBlock = false;
            } else {
                const lang = line.trim().replace("```", "").trim();
                html += `<pre class="review-code-block"><code data-lang="${lang}">`;
                inCodeBlock = true;
            }
            continue;
        }

        if (inCodeBlock) {
            html += escapeHtml(line) + "\n";
            continue;
        }

        if (line.startsWith("## ")) {
            html += `<h3 class="review-h2">${line.replace("## ", "")}</h3>`;
        } else if (line.startsWith("### ")) {
            html += `<h4 class="review-h3">${line.replace("### ", "")}</h4>`;
        } else if (line.startsWith("# ")) {
            html += `<h2 class="review-h1">${line.replace("# ", "")}</h2>`;
        } else if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
            const content = line.trim().replace(/^[-*]\s/, "");
            html += `<div class="review-bullet">• ${formatInline(content)}</div>`;
        } else if (/^\d+\.\s/.test(line.trim())) {
            html += `<div class="review-bullet">${formatInline(line.trim())}</div>`;
        } else if (line.trim() === "") {
            html += `<div class="review-spacer"></div>`;
        } else {
            html += `<p class="review-text">${formatInline(line)}</p>`;
        }
    }

    if (inCodeBlock) html += "</code></pre>";
    return html;
}

function formatInline(text) {
    text = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    text = text.replace(/(?<!\*)\*(?!\*)(.*?)(?<!\*)\*(?!\*)/g, "<em>$1</em>");
    return text;
}

function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export default function EvaluationOutput({ result, loading, candidateName }) {
    const [copied, setCopied] = useState(false);
    const rating = result ? extractRating(result) : null;

    const copyToClipboard = () => {
        if (!result) return;
        navigator.clipboard.writeText(result).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="output-section">
            <div className="output-header">
                <div className="output-title-group">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                    <h2>{candidateName ? `Evaluation — ${candidateName}` : "AI Evaluation"}</h2>
                </div>
                {result && !loading && (
                    <button onClick={copyToClipboard} className="copy-btn" id="copy-review-btn" title="Copy to clipboard">
                        {copied ? (
                            <>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                                Copied!
                            </>
                        ) : (
                            <>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                </svg>
                                Copy
                            </>
                        )}
                    </button>
                )}
            </div>

            <div className="output-body">
                {loading && (
                    <>
                        <div className="evaluating-message">
                            <span className="spinner" />
                            Evaluating candidate's approach...
                        </div>
                        <SkeletonLoader />
                    </>
                )}

                {!loading && !result && (
                    <div className="empty-state">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        <p>Enter the interview question, record the candidate's approach, and click <strong>"Evaluate"</strong> to get AI-powered feedback.</p>
                    </div>
                )}

                {!loading && result && (
                    <>
                        {rating !== null && <StarRating rating={rating} />}
                        <div
                            className="review-content fade-in"
                            dangerouslySetInnerHTML={{ __html: formatReview(result) }}
                        />
                    </>
                )}
            </div>
        </div>
    );
}
