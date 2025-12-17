import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, CheckCircle, AlertTriangle, XCircle, FileText, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Document Types Configuration
const DOC_TYPES = [
    { id: 'nric', label: 'NRIC / Passport', required: true, checkExpiry: false },
    { id: 'cidb', label: 'CIDB Green Card', required: true, checkExpiry: true },
    { id: 'ogsp', label: 'Safety Passport (OGSP)', required: false, checkExpiry: true },
];

const Wallet = () => {
    const navigate = useNavigate();
    const [docs, setDocs] = useState({
        'nric': { preview: 'https://placehold.co/400x200/png?text=NRIC+Preview', expiry: '2026-01-01', status: 'valid' },
        'cidb': { preview: 'https://placehold.co/400x200/png?text=CIDB+Card', expiry: '2026-06-15', status: 'valid' }
    });
    // Mock data structure: { [id]: { file: File, preview: string, expiry: string } }

    const handleUpload = (id, e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setDocs(prev => ({
                    ...prev,
                    [id]: {
                        ...prev[id],
                        file,
                        preview: reader.result,
                        status: 'pending' // pending -> verified (mock)
                    }
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleExpiryChange = (id, date) => {
        setDocs(prev => ({
            ...prev,
            [id]: { ...prev[id], expiry: date }
        }));
    };

    const validateDoc = (id) => {
        const doc = docs[id];
        const config = DOC_TYPES.find(d => d.id === id);

        if (!doc || !doc.preview) return { status: 'missing', msg: 'Required' };

        if (config.checkExpiry) {
            if (!doc.expiry) return { status: 'invalid', msg: 'Expiry Date Needed' };
            const expiryDate = new Date(doc.expiry);
            const today = new Date();
            if (expiryDate < today) return { status: 'error', msg: 'EXPIRED - BLOCKED' };

            // Warning for near expiry (e.g. 30 days)
            const diffTime = Math.abs(expiryDate - today);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            if (diffDays < 30) return { status: 'warning', msg: 'Expiring Soon' };
        }

        return { status: 'valid', msg: 'Verified' };
    };

    const allValid = DOC_TYPES.filter(d => d.required).every(d => validateDoc(d.id).status === 'valid' || validateDoc(d.id).status === 'warning');

    const getStatusColor = (status) => {
        switch (status) {
            case 'valid': return 'hsl(var(--color-success))';
            case 'warning': return 'hsl(var(--color-warning))';
            case 'error': return 'hsl(var(--color-error))';
            default: return 'hsl(var(--color-text-muted))';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'valid': return <CheckCircle size={18} />;
            case 'warning': return <AlertTriangle size={18} />;
            case 'error': return <XCircle size={18} />;
            default: return <FileText size={18} />;
        }
    };

    return (
        <div className="container" style={{ paddingBottom: '5rem' }}>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="text-center mt-4 mb-6">
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Compliance Wallet</h1>
                    <p style={{ color: 'hsl(var(--color-text-muted))' }}>Manage your Site Pass & ID</p>
                </div>

                {DOC_TYPES.map((type) => {
                    const validation = validateDoc(type.id);
                    const doc = docs[type.id];

                    return (
                        <div key={type.id} className="card mb-6" style={{ position: 'relative', overflow: 'hidden' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <h3 style={{ fontWeight: 600, fontSize: '1.1rem' }}>{type.label}</h3>
                                <span style={{
                                    color: getStatusColor(validation.status),
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.25rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 600,
                                    textTransform: 'uppercase'
                                }}>
                                    {getStatusIcon(validation.status)} {validation.msg}
                                </span>
                            </div>

                            {doc?.preview ? (
                                <div style={{ position: 'relative', borderRadius: 'var(--radius-sm)', overflow: 'hidden', marginBottom: '1rem', border: '1px solid hsl(var(--color-surface-hover))' }}>
                                    <img src={doc.preview} alt="Preview" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                    {/* Watermark Overlay */}
                                    <div style={{
                                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        background: 'rgba(0,0,0,0.3)',
                                        pointerEvents: 'none'
                                    }}>
                                        <span style={{
                                            color: 'rgba(255,255,255,0.5)',
                                            transform: 'rotate(-45deg)',
                                            fontSize: '1.5rem',
                                            fontWeight: 700,
                                            whiteSpace: 'nowrap',
                                            border: '2px solid rgba(255,255,255,0.5)',
                                            padding: '0.5rem 1rem'
                                        }}>
                                            FOR K&L PLANT USE ONLY
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => setDocs(prev => { const n = { ...prev }; delete n[type.id]; return n; })}
                                        style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(0,0,0,0.6)', color: 'white', border: 'none', borderRadius: '50%', padding: '4px', cursor: 'pointer' }}
                                    >
                                        <XCircle size={20} />
                                    </button>
                                </div>
                            ) : (
                                <div style={{
                                    border: '2px dashed hsl(var(--color-surface-hover))',
                                    borderRadius: 'var(--radius-sm)',
                                    height: '120px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1rem',
                                    cursor: 'pointer',
                                    position: 'relative'
                                }}>
                                    <Upload size={24} style={{ color: 'hsl(var(--color-text-muted))', marginBottom: '0.5rem' }} />
                                    <span style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.9rem' }}>Tap to Upload</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleUpload(type.id, e)}
                                        style={{ position: 'absolute', opacity: 0, width: '100%', height: '100%', cursor: 'pointer' }}
                                    />
                                </div>
                            )}

                            {type.checkExpiry && (
                                <div className="input-group" style={{ marginBottom: 0 }}>
                                    <label className="input-label">Expiry Date</label>
                                    <input
                                        type="date"
                                        className="input-field"
                                        value={doc?.expiry || ''}
                                        onChange={(e) => handleExpiryChange(type.id, e.target.value)}
                                        style={{ colorScheme: 'dark' }} // Force dark calendar picker
                                    />
                                </div>
                            )}
                        </div>
                    );
                })}

                <button
                    className={`btn w-full ${allValid ? 'btn-primary' : 'btn-outline'}`}
                    disabled={!allValid}
                    onClick={() => navigate('/dashboard')}
                    style={{ opacity: allValid ? 1 : 0.5, marginTop: '1rem' }}
                >
                    Go to Dashboard <ArrowRight size={18} />
                </button>

            </motion.div>
        </div>
    );
};

export default Wallet;
