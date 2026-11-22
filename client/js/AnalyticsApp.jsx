const { useState, useEffect } = React;

const AnalyticsApp = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        const subjects = (typeof COURSES !== 'undefined' ? COURSES : []).slice(0, 8).map((course) => {
            const progress = getCP(course.id);
            return { name: course.title, score: Math.min(100, Math.round(((progress.done?.length || 0) / (course.lessons?.length || 1)) * 100)), color: 'var(--accent)' };
        });
        setData({ totalXP: totalXP(), level: calcLevel(totalXP()), subjects, activity: [] });
    }, []);

    if (!data) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', color: '#888' }}>
            <div className="pulse-glow" style={{ width: '60px', height: '60px', borderRadius: '50%', border: '3px solid var(--accent)', borderTopColor: 'transparent', animation: 'spin 1s linear infinite', marginBottom: '20px' }}></div>
            <div style={{ fontWeight: 800, letterSpacing: '2px' }}>ANALIZATOR YUKLANMOQDA...</div>
        </div>
    );

    return (
        <div className="fade-in" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1 className="neon-text" style={{ fontSize: '2.5rem', fontWeight: 950 }}>TAHLIL <span style={{ color: 'var(--accent)' }}>MARKAZI</span></h1>
                <div style={{ padding: '10px 20px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', color: '#888', fontWeight: 700, fontSize: '0.8rem' }}>OXIRGI YANGILANISH: HOZIR</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '30px' }}>
                {/* SUBJECT MASTERY */}
                <div className="glass-neon" style={{ padding: '30px', borderRadius: '25px' }}>
                    <h3 style={{ marginBottom: '25px', fontWeight: 900, fontSize: '1.2rem' }}>📚 FANLARNI O'ZLASHTIRISH</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {data.subjects.map(s => (
                            <div key={s.name}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 800 }}>
                                    <span>{s.name}</span>
                                    <span style={{ color: s.color }}>{s.score}%</span>
                                </div>
                                <div style={{ height: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                                    <div style={{ width: `${s.score}%`, height: '100%', background: s.color, boxShadow: `0 0 15px ${s.color}60`, borderRadius: '10px' }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* WEEKLY ACTIVITY */}
                <div className="glass-neon" style={{ padding: '30px', borderRadius: '25px' }}>
                    <h3 style={{ marginBottom: '25px', fontWeight: 900, fontSize: '1.2rem' }}>⚡ HAFTALIK FAOLLIYAT</h3>
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '150px', paddingTop: '20px' }}>
                        {data.activity.length ? data.activity.map((h, i) => (
                            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', width: '10%' }}>
                                <div className="pulse-glow" style={{ height: `${h * 4}px`, width: '100%', background: 'var(--accent)', borderRadius: '6px 6px 0 0' }}></div>
                                <span style={{ fontSize: '0.6rem', color: '#555', fontWeight: 800, textAlign: 'center' }}>{['D', 'S', 'C', 'P', 'J', 'S', 'Y'][i]}</span>
                            </div>
                        )) : <div style={{ color: '#888', width: '100%', textAlign: 'center' }}>Hali faoliyat tarixi mavjud emas.</div>}
                    </div>
                </div>
            </div>

            {/* PERFORMANCE INSIGHTS */}
            <div className="glass-neon" style={{ padding: '30px', borderRadius: '25px' }}>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: 'rgba(0,255,136,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🎯</div>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '5px' }}>AI TAVSIYALARI</h2>
                        <p style={{ color: '#888', lineHeight: '1.6' }}>Sizning matematikaga bo'lgan qobiliyatingiz yuqori! Lekin ingliz tili darslariga ko'proq e'tibor berishingizni maslahat beramiz. Bugun kamida 3 ta ingliz tili testini yakunlang.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

window.renderReactAnalyticsRoot = function() {
    const rootEl = document.getElementById('react-analytics-root');
    if (rootEl) {
        if (!window._analyticsRoot) window._analyticsRoot = ReactDOM.createRoot(rootEl);
        window._analyticsRoot.render(<AnalyticsApp />);
    }
};
