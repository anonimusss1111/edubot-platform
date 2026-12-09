const { useState, useEffect, useMemo } = React;

// --- SUBJECTS CONFIGURATION ---
const SUBJECTS = [
    { id: 'math', label: 'Matematika', icon: '📐', col: '#00ff88' },
    { id: 'native', label: 'Ona tili', icon: '✍️', col: '#ff00ff' },
    { id: 'english', label: 'Ingliz tili', icon: '🇬🇧', col: '#00ccff' },
    { id: 'history', label: 'Tarix', icon: '🏛️', col: '#ffc800' },
    { id: 'biology', label: 'Biologiya', icon: '🌿', col: '#10b981' },
    { id: 'chemistry', label: 'Kimyo', icon: '🧪', col: '#fbbf24' },
    { id: 'physics', label: 'Fizika', icon: '⚛️', col: '#6366f1' },
    { id: 'geography', label: 'Geografiya', icon: '🌍', col: '#3b82f6' },
    { id: 'literature', label: 'Adabiyot', icon: '📚', col: '#f472b6' },
    { id: 'it', label: 'Informatika', icon: '💻', col: '#ec4899' },
    { id: 'russian', label: 'Rus tili', icon: '🇷🇺', col: '#4ade80' },
    { id: 'german', label: 'Nemis tili', icon: '🇩🇪', col: '#f59e0b' },
    { id: 'french', label: 'Fransuz tili', icon: '🇫🇷', col: '#8b5cf6' },
    { id: 'astronomy', label: 'Astronomiya', icon: '🔭', col: '#a78bfa' },
    { id: 'law', label: 'Huquq', icon: '⚖️', col: '#f87171' }
];

// --- MAIN ADMIN APP ---
const AdminApp = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [stats, setStats] = useState(null);
    const [health, setHealth] = useState(null);
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedS, setSelectedS] = useState(null);
    const [step, setStep] = useState('subjects'); // subjects | form
    const [qData, setQData] = useState({ q: '', opts: ['', '', ''], correct: 0 });

    useEffect(() => {
        const auth = localStorage.getItem('edubot_admin_auth');
        if (auth === 'true') setIsAuthenticated(true);
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
            const token = window.getAuthToken ? window.getAuthToken() : sessionStorage.getItem('edubot_token');
            const fetchData = async () => {
                try {
                    const s = await fetch(`${API}/admin/stats`, { headers: { Authorization: `Bearer ${token}` }}).then(r => r.json());
                    const h = await fetch(`${API}/admin/health`, { headers: { Authorization: `Bearer ${token}` }}).then(r => r.json());
                    const u = await fetch(`${API}/admin/users`, { headers: { Authorization: `Bearer ${token}` }}).then(r => r.json());
                    setStats(s); setHealth(h); setUsers(u.users || []);
                } catch (e) { console.error('Data fetch error:', e); }
            };
            fetchData();
            const timer = setInterval(fetchData, 15000);
            return () => clearInterval(timer);
        }
    }, [isAuthenticated]);

    // Keyboard mapped A/S/D
    useEffect(() => {
        if (step === 'form') {
            const handleKey = (e) => {
                if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
                const k = e.key.toLowerCase();
                if (k === 'a') setQData(p => ({...p, correct: 0}));
                if (k === 's') setQData(p => ({...p, correct: 1}));
                if (k === 'd') setQData(p => ({...p, correct: 2}));
            };
            window.addEventListener('keydown', handleKey);
            return () => window.removeEventListener('keydown', handleKey);
        }
    }, [step]);

    const handleLogin = (e) => {
        e.preventDefault();
        if (['admin', 'admin123', '2008'].includes(passwordInput)) {
            localStorage.setItem('edubot_admin_auth', 'true');
            setIsAuthenticated(true);
        } else {
            alert('Xato parol!');
            setPasswordInput('');
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
                <div className="glass-neon" style={{ padding: '40px', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🛡️</div>
                    <h2 className="neon-text" style={{ fontSize: '1.8rem', marginBottom: '30px' }}>COMMAND LOGIN</h2>
                    <form onSubmit={handleLogin}>
                        <input type="password" value={passwordInput} onChange={e=>setPasswordInput(e.target.value)} placeholder="Maxfiy kod"
                            style={{ width: '100%', padding: '15px', background: 'rgba(0,0,0,0.4)', border: '1px solid #333', borderRadius: '12px', color: '#fff', marginBottom: '20px', textAlign: 'center', fontSize: '1.2rem' }} />
                        <button className="daxshat-btn" style={{ width: '100%', justifyContent: 'center' }}>ACCESS GRANTED</button>
                    </form>
                </div>
            </div>
        );
    }

    const filteredUsers = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '30px', padding: '10px' }}>
            
            {/* UNIFIED SIDEBAR: STATUS & USERS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="glass-neon" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '0.9rem', fontWeight: 900 }}>⚡ ENGINE STATUS</h3>
                        <div className="pulse-glow" style={{ width: '10px', height: '10px', borderRadius: '50%', background: health?.mongodb === 'Connected' ? '#00ff88' : '#ff4444' }}></div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ fontSize: '0.6rem', color: '#888' }}>USERS</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 900 }}>{stats?.totalUsers || '--'}</div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ fontSize: '0.6rem', color: '#888' }}>UPTIME</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 900 }}>{health ? Math.floor(health.uptime/60)+'m' : '--'}</div>
                        </div>
                    </div>
                </div>

                <div className="glass-neon" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 900, marginBottom: '15px' }}>👥 USER LIST</h3>
                    <input type="text" placeholder="Qidiruv..." value={search} onChange={e=>setSearch(e.target.value)}
                        style={{ width: '100%', padding: '10px', background: 'rgba(0,0,0,0.3)', border: '1px solid #333', borderRadius: '10px', color: '#fff', marginBottom: '15px', fontSize: '0.8rem' }} />
                    <div style={{ flex: 1, overflowY: 'auto', maxHeight: '500px' }}>
                        {filteredUsers.map(u => (
                            <div key={u._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <div>
                                    <div style={{ fontSize: '0.8rem', fontWeight: 800 }}>{u.name}</div>
                                    <div style={{ fontSize: '0.65rem', color: '#666' }}>{u.xp} XP</div>
                                </div>
                                <span style={{ fontSize: '0.6rem', background: u.role==='admin'?'#ef4444':'#6366f1', color: '#fff', padding: '2px 8px', borderRadius: '6px' }}>{u.role.toUpperCase()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* MAIN AREA: CONTENT MANAGEMENT */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', background: 'rgba(15,23,42,0.6)', borderRadius: '20px' }}>
                    <h2 className="neon-text" style={{ fontSize: '1.4rem' }}>ADMIN COMMAND CENTER</h2>
                    <button className="daxshat-btn" onClick={() => { localStorage.removeItem('edubot_admin_auth'); if (window.exitAdminPanel) window.exitAdminPanel(); else setIsAuthenticated(false); }}>BOSH SAHIFA</button>
                </div>

                {step === 'subjects' ? (
                    <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px' }}>
                        {SUBJECTS.map(s => (
                            <div key={s.id} onClick={() => { setSelectedS(s); setStep('form'); }} className="glass-neon" style={{ padding: '30px', borderRadius: '25px', cursor: 'pointer', textAlign: 'center', transition: '.3s', border: '1px solid rgba(255,255,255,0.05)' }} onMouseOver={e=>e.currentTarget.style.borderColor=s.col} onMouseOut={e=>e.currentTarget.style.borderColor='rgba(255,255,255,0.05)'}>
                                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>{s.icon}</div>
                                <div style={{ fontWeight: 900, fontSize: '1rem' }}>{s.label.toUpperCase()}</div>
                                <div style={{ color: '#555', fontSize: '0.7rem', marginTop: '5px' }}>{JSON.parse(localStorage.getItem('adminSubjectQuestions')||'[]').filter(x=>x.subject===s.id).length} SAVOL</div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="glass-neon fade-in" style={{ padding: '30px', position: 'relative' }}>
                        <button onClick={() => setStep('subjects')} style={{ position: 'absolute', left: '25px', top: '25px', background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '1.2rem' }}>←</button>
                        <h2 style={{ textAlign: 'center', marginBottom: '30px', fontWeight: 900 }}>{selectedS.icon} {selectedS.label.toUpperCase()} SAVOL QO'SHISH</h2>
                        
                        <form onSubmit={e => {
                            e.preventDefault();
                            const all = JSON.parse(localStorage.getItem('adminSubjectQuestions') || '[]');
                            all.push({ ...qData, subject: selectedS.id, id: Date.now() });
                            localStorage.setItem('adminSubjectQuestions', JSON.stringify(all));
                            setQData({ q: '', opts: ['', '', ''], correct: 0 });
                            alert('Saqlandi! Keyingisini qo\'shing.');
                        }}>
                            <textarea required value={qData.q} onChange={e=>setQData({...qData, q: e.target.value})} placeholder="Savol matni..." 
                                style={{ width: '100%', height: '120px', padding: '20px', background: 'rgba(0,0,0,0.3)', border: '1px solid #333', borderRadius: '15px', color: '#fff', fontSize: '1.1rem', marginBottom: '20px' }} />
                            
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '25px' }}>
                                {['A', 'S', 'D'].map((lbl, idx) => (
                                    <div key={lbl}>
                                        <input required value={qData.opts[idx]} onChange={e => { const o = [...qData.opts]; o[idx] = e.target.value; setQData({...qData, opts: o}) }} placeholder={`Variant ${lbl}`} 
                                            style={{ width: '100%', padding: '12px', background: 'rgba(0,0,0,0.2)', border: '1px solid #333', borderRadius: '12px', color: '#fff', marginBottom: '8px' }} />
                                        <div onClick={() => setQData({...qData, correct: idx})} className={`variant-btn ${qData.correct === idx ? 'active' : ''}`} style={{ width: '100%', height: '40px', background: qData.correct===idx?'var(--accent)':'rgba(255,255,255,0.05)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, cursor: 'pointer' }}>{lbl} TUGMASI</div>
                                    </div>
                                ))}
                            </div>
                            
                            <button className="daxshat-btn" style={{ width: '100%', padding: '18px', justifyContent: 'center' }}>SAVOLNI SAQLASH ✅</button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

window.renderReactAdminRoot = function() {
    const rootEl = document.getElementById('react-admin-root');
    if (rootEl) {
        if (!window._adminRoot) window._adminRoot = ReactDOM.createRoot(rootEl);
        window._adminRoot.render(<AdminApp />);
    }
};
