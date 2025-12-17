import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [step, setStep] = useState(1); // 1: Phone, 2: PIN
    const [phone, setPhone] = useState('');
    const [pin, setPin] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handlePhoneSubmit = (e) => {
        e.preventDefault();
        if (phone.length > 8) {
            setLoading(true);
            setTimeout(() => {
                setLoading(false);
                setStep(2);
            }, 800);
        }
    };

    const handlePinSubmit = (e) => {
        e.preventDefault();
        if (pin.length === 6) {
            setLoading(true);
            setTimeout(() => {
                // Mock successful login
                navigate('/loa');
            }, 1000);
        }
    };

    return (
        <div className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card"
            >
                <div className="text-center mb-6">
                    <div style={{ display: 'inline-flex', padding: '12px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%', marginBottom: '1rem' }}>
                        <ShieldCheck size={32} className="text-primary" />
                    </div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Contractor Portal</h1>
                    <p style={{ color: 'hsl(var(--color-text-muted))' }}>Secure Access for Site Workers</p>
                </div>

                {step === 1 && (
                    <motion.form
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        onSubmit={handlePhoneSubmit}
                    >
                        <div className="input-group">
                            <label className="input-label">Phone Number</label>
                            <div style={{ position: 'relative' }}>
                                <Phone size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--color-text-muted))' }} />
                                <input
                                    type="tel"
                                    placeholder="012 345 6789"
                                    className="input-field w-full"
                                    style={{ paddingLeft: '40px' }}
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            disabled={loading}
                        >
                            {loading ? 'Verifying...' : 'Continue'}
                            {!loading && <ArrowRight size={18} />}
                        </button>
                        <p className="text-center mt-4" style={{ fontSize: '0.8rem', color: 'hsl(var(--color-text-muted))' }}>
                            By continuing, you agree to our Terms of Service.
                        </p>
                    </motion.form>
                )}

                {step === 2 && (
                    <motion.form
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onSubmit={handlePinSubmit}
                    >
                        <div className="input-group">
                            <label className="input-label">Security PIN (6-Digits)</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--color-text-muted))' }} />
                                <input
                                    type="password"
                                    maxLength={6}
                                    placeholder="• • • • • •"
                                    className="input-field w-full"
                                    style={{ paddingLeft: '40px', letterSpacing: '4px', fontSize: '1.2rem' }}
                                    value={pin}
                                    onChange={(e) => setPin(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                            disabled={loading}
                        >
                            {loading ? 'Authenticating...' : 'Login'}
                            {!loading && <ArrowRight size={18} />}
                        </button>
                        <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="btn w-full mt-2"
                            style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.9rem' }}
                        >
                            Back to Phone Number
                        </button>
                    </motion.form>
                )}
            </motion.div>

            <div className="text-center mt-4">
                <p style={{ color: 'hsl(var(--color-text-muted))', fontSize: '0.8rem' }}>
                    Restricted System • K&L Plant Engineering
                </p>
            </div>
        </div>
    );
};

export default Login;
