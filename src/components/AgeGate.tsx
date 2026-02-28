interface AgeGateProps {
    onVerify: () => void
}

export default function AgeGate({ onVerify }: AgeGateProps) {
    return (
        <div className="age-gate">
            <div className="age-gate-card">
                <div style={{
                    width: '64px', height: '64px', margin: '0 auto var(--space-md)',
                    background: 'rgba(200, 147, 63, 0.1)', border: '1px solid rgba(200, 147, 63, 0.2)',
                    borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontFamily: 'var(--font-display)',
                    fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-primary)'
                }}>
                    B
                </div>
                <h2 className="age-gate-title">Age Verification</h2>
                <p className="age-gate-desc">
                    You must be of legal drinking age in your country of residence to enter this site.
                    Are you 21 years of age or older?
                </p>
                <div className="age-gate-buttons">
                    <button className="btn btn-primary" onClick={onVerify}>
                        Yes, I'm 21+
                    </button>
                    <button
                        className="btn btn-outline"
                        onClick={() => window.location.href = 'https://google.com'}
                    >
                        No, I'm Not
                    </button>
                </div>
            </div>
        </div>
    )
}
