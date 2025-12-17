import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Invoices = () => {
    const navigate = useNavigate();

    // Mock Invoice Data
    const invoice = {
        id: 'INV-2025-001',
        period: '01 Dec - 07 Dec 2025',
        items: [
            { desc: 'General Service (Standard)', hours: 40, rate: 15.00, total: 600.00 },
            { desc: 'Public Holiday Surcharge (Dec 25)', hours: 8, rate: 45.00, total: 360.00 },
        ],
        deductions: [
            { desc: 'Safety Helmet Loan', amount: 50.00 }
        ],
        total: 910.00
    };

    const handleDownload = () => {
        alert('Mock PDF Downloaded for ' + invoice.id);
    };

    return (
        <div className="container" style={{ paddingBottom: '3rem' }}>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="mb-6 mt-4 flex justify-between items-center" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>My Earnings</h1>
                        <p style={{ color: 'hsl(var(--color-text-muted))' }}>Self-Billed Invoices</p>
                    </div>
                    <button onClick={() => navigate('/dashboard')} style={{ color: 'hsl(var(--color-primary))', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Done</button>
                </div>

                <div className="card mb-6">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid hsl(var(--color-surface-hover))' }}>
                        <div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{invoice.id}</h3>
                            <p style={{ fontSize: '0.85rem', color: 'hsl(var(--color-text-muted))' }}>{invoice.period}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: 700, color: 'hsl(var(--color-success))' }}>RM {invoice.total.toFixed(2)}</span>
                            <span style={{ fontSize: '0.75rem', color: 'hsl(var(--color-text-muted))', textTransform: 'uppercase' }}>Paid</span>
                        </div>
                    </div>

                    <div className="mb-4">
                        <h4 style={{ fontSize: '0.9rem', color: 'hsl(var(--color-text-muted))', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Breakdown</h4>
                        {invoice.items.map((item, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                                <span>{item.desc} <span style={{ color: 'hsl(var(--color-text-muted))' }}>({item.hours}h)</span></span>
                                <span>{item.total.toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mb-4" style={{ paddingTop: '0.5rem', borderTop: '1px dashed hsl(var(--color-surface-hover))' }}>
                        {invoice.deductions.map((item, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.95rem', color: 'hsl(var(--color-error))' }}>
                                <span>{item.desc}</span>
                                <span>- {item.amount.toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <button onClick={handleDownload} className="btn btn-outline w-full mt-2" style={{ borderColor: 'hsl(var(--color-primary))', color: 'hsl(var(--color-primary))' }}>
                        <Download size={18} /> Download Voucher
                    </button>
                </div>

                {/* LHDN Mapping Info */}
                <div className="card" style={{ background: 'rgba(59, 130, 246, 0.05)', borderColor: 'rgba(59, 130, 246, 0.2)' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <Info size={20} className="text-primary" />
                        <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>LHDN e-Invoice Data</h3>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'hsl(var(--color-text-muted))', marginBottom: '1rem' }}>
                        Use these details for MyInvois Portal verification.
                    </p>

                    <div style={{ fontSize: '0.85rem', display: 'grid', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'hsl(var(--color-text-muted))' }}>Buyer TIN:</span>
                            <span style={{ fontFamily: 'monospace' }}>C20230001888</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'hsl(var(--color-text-muted))' }}>Classification:</span>
                            <span style={{ fontFamily: 'monospace' }}>022 (Services)</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'hsl(var(--color-text-muted))' }}>Description:</span>
                            <span style={{ textAlign: 'right' }}>Contract Services: Dec 2025</span>
                        </div>
                    </div>
                </div>

            </motion.div>
        </div>
    );
};

export default Invoices;
