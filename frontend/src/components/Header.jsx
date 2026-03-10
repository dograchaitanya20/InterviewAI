export default function Header() {
    return (
        <header className="header">
            <div className="header-inner">
                <div className="logo-group">
                    <div className="logo-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="logo-text">Interview<span className="logo-accent">AI</span></h1>
                        <p className="logo-tagline">Smart Interview Assistant — Evaluate Candidates in Real-Time</p>
                    </div>
                </div>
                <div className="header-badges">
                    <span className="badge badge-green">
                        <span className="badge-dot green" />
                        Live
                    </span>
                    <span className="badge badge-purple">AI Powered</span>
                </div>
            </div>
        </header>
    );
}
