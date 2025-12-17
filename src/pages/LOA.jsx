import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PenTool, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LOA = () => {
    const canvasRef = useRef(null);
    const [isSigned, setIsSigned] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const [isDrawing, setIsDrawing] = useState(false);
    const navigate = useNavigate();

    // Resize canvas on mount
    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const parent = canvas.parentElement;
            canvas.width = parent.clientWidth;
            canvas.height = 200;

            const ctx = canvas.getContext('2d');
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#3b82f6';
            ctx.lineCap = 'round';
        }
    }, []);

    const getPos = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    };

    const startDrawing = (e) => {
        e.preventDefault(); // Prevent scroll on touch
        setIsDrawing(true);
        const pos = getPos(e);
        const ctx = canvasRef.current.getContext('2d');
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    };

    const draw = (e) => {
        if (!isDrawing) return;
        e.preventDefault();
        const pos = getPos(e);
        const ctx = canvasRef.current.getContext('2d');
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
        setIsSigned(true);
    };

    const stopDrawing = () => {
        setIsDrawing(false);
    };

    const clearSignature = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setIsSigned(false);
    };

    const handleComplete = () => {
        if (agreed && isSigned) {
            // Mock saving signature
            navigate('/wallet'); // Next step: Compliance Wallet (Module 2) OR Dashboard? Runbook says "Dashboard" usually comes after checks.
            // Wait, Module 2 is Compliance Wallet. 
            // Flow: Login -> LOA -> Upload Docs -> Wait for Verify? 
            // Let's send to Wallet for now as "Onboarding" continues.
        }
    };

    return (
        <div className="container" style={{ paddingBottom: '2rem' }}>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="card mt-4"
            >
                <div className="text-center mb-6">
                    <div style={{ display: 'inline-flex', padding: '12px', background: 'rgba(219, 39, 119, 0.1)', borderRadius: '50%', marginBottom: '1rem' }}>
                        <PenTool size={32} style={{ color: '#db2777' }} />
                    </div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Letter of Appointment</h1>
                    <p style={{ color: 'hsl(var(--color-text-muted))' }}>Review and Sign Digitally</p>
                </div>

                <div className="legal-box mb-6" style={{
                    background: 'rgba(15, 23, 42, 0.5)',
                    padding: '1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid hsl(var(--color-surface-hover))',
                    maxHeight: '250px',
                    overflowY: 'auto',
                    fontSize: '0.9rem',
                    color: 'hsl(var(--color-text-muted))'
                }}>
                    <h3 className="text-primary font-bold mb-2">LETTER OF APPOINTMENT (INTERIM)</h3>
                    <p className="mb-2"><strong>Validity:</strong> 14 Days with Automatic Month-to-Month Survival Clause.</p>
                    <p className="mb-2"><strong>Key Clause:</strong> "The Company shall pay a service fee calculated per hour of <strong>productive service</strong>. Payment is conditional upon submission of a Verified Job Report detailing specific <strong>output</strong>."</p>
                    <p className="mb-2"><strong>Benefits:</strong> You are not entitled to EPF/SOCSO as an Independent Contractor.</p>
                    <p className="mb-2"><strong>Safety:</strong> "You must possess valid CIDB Green Card and wear PPE at all times."</p>
                    <p className="mb-2"><strong>Privacy:</strong> By signing, you consent to background checks and data processing under PDPA 2010.</p>
                </div>

                <div className="mb-6">
                    <label className="flex items-start gap-3 p-3 rounded-lg border border-transparent hover:bg-[hsl(var(--color-surface-hover))] cursor-pointer transition-colors" style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                        <input
                            type="checkbox"
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                            style={{ marginTop: '4px', width: '18px', height: '18px', accentColor: 'hsl(var(--color-primary))' }}
                        />
                        <span style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
                            I agree to the terms above and confirm I am an <strong>Independent Contractor</strong>.
                        </span>
                    </label>
                </div>

                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <label className="input-label">Digital Signature</label>
                        <button
                            type="button"
                            onClick={clearSignature}
                            style={{ background: 'none', border: 'none', color: 'hsl(var(--color-error))', fontSize: '0.8rem', cursor: 'pointer' }}
                        >
                            Clear
                        </button>
                    </div>
                    <div style={{
                        border: '2px dashed hsl(var(--color-surface-hover))',
                        borderRadius: 'var(--radius-md)',
                        background: 'hsl(var(--color-bg))',
                        overflow: 'hidden',
                        touchAction: 'none' // Critical for touch drawing
                    }}>
                        <canvas
                            ref={canvasRef}
                            onMouseDown={startDrawing}
                            onMouseMove={draw}
                            onMouseUp={stopDrawing}
                            onMouseLeave={stopDrawing}
                            onTouchStart={startDrawing}
                            onTouchMove={draw}
                            onTouchEnd={stopDrawing}
                            style={{ width: '100%', height: '200px', display: 'block' }}
                        />
                    </div>
                    {!isSigned && (
                        <p style={{ fontSize: '0.8rem', color: 'hsl(var(--color-warning))', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <AlertTriangle size={14} /> Please sign in the box above
                        </p>
                    )}
                </div>

                <button
                    onClick={handleComplete}
                    disabled={!agreed || !isSigned}
                    className={`btn w-full ${agreed && isSigned ? 'btn-primary' : 'btn-outline'}`}
                    style={{ opacity: agreed && isSigned ? 1 : 0.5 }}
                >
                    Accept & Continue <ArrowRight size={18} />
                </button>

            </motion.div>
        </div>
    );
};

export default LOA;
