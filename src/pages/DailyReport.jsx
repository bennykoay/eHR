import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Camera, AlertOctagon, Send } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const DailyReport = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const [reportDate, setReportDate] = useState(new Date().toISOString().split('T')[0]);
    const [checklist, setChecklist] = useState({ toolbox: false, ppe: false });
    const [output, setOutput] = useState('');
    const [hours, setHours] = useState('');
    const [rateInfo, setRateInfo] = useState({ type: 'Standard', multiplier: 1 });

    // Logic: Check Date for Surcharge
    useEffect(() => {
        const date = new Date(reportDate);
        const day = date.getDay(); // 0 = Sunday
        // Mock Holiday list
        const holidays = ['2025-12-25', '2025-01-01'];

        if (holidays.includes(reportDate)) {
            setRateInfo({ type: 'Public Holiday', multiplier: 3 });
        } else if (day === 0) {
            setRateInfo({ type: 'Sunday', multiplier: 2 });
        } else {
            setRateInfo({ type: 'Standard', multiplier: 1 });
        }
    }, [reportDate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (output.length <= 10) return;
        // Mock Submit
        navigate('/invoices'); // Next module: Billing
    };

    const isOutputValid = output.length > 10;

    return (
        <div className="container" style={{ paddingBottom: '3rem' }}>
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
            >
                <div className="mb-6 mt-4">
                    <button onClick={() => navigate('/dashboard')} style={{ background: 'none', border: 'none', color: 'hsl(var(--color-text-muted))', marginBottom: '0.5rem', cursor: 'pointer' }}>&larr; Back</button>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Daily Report</h1>
                    <p style={{ color: 'hsl(var(--color-primary))' }}>{jobId || 'Unknown Job'}</p>
                </div>

                <form onSubmit={handleSubmit} className="card">
                    {/* Section 1: Date & Rate */}
                    <div className="mb-6">
                        <label className="input-label">Date</label>
                        <input
                            type="date"
                            className="input-field w-full"
                            value={reportDate}
                            onChange={(e) => setReportDate(e.target.value)}
                            style={{ colorScheme: 'dark' }}
                        />
                        {rateInfo.multiplier > 1 && (
                            <div style={{ marginTop: '0.5rem', background: 'rgba(245, 158, 11, 0.1)', color: 'hsl(var(--color-warning))', padding: '0.5rem', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <AlertOctagon size={16} />
                                <strong>{rateInfo.type} Rate Active (x{rateInfo.multiplier})</strong>
                            </div>
                        )}
                    </div>

                    {/* Section 2: Safety */}
                    <div className="mb-6">
                        <h3 className="input-label mb-2">Safety Declaration</h3>
                        <label className="flex items-center gap-3 p-2 rounded hover:bg-[hsl(var(--color-surface-hover))] cursor-pointer" style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.5rem' }}>
                            <input type="checkbox" checked={checklist.toolbox} onChange={(e) => setChecklist({ ...checklist, toolbox: e.target.checked })}
                                style={{ width: '18px', height: '18px', accentColor: 'hsl(var(--color-primary))' }} />
                            <span>I attended Toolbox Talk</span>
                        </label>
                        <label className="flex items-center gap-3 p-2 rounded hover:bg-[hsl(var(--color-surface-hover))] cursor-pointer" style={{ display: 'flex', gap: '0.75rem' }}>
                            <input type="checkbox" checked={checklist.ppe} onChange={(e) => setChecklist({ ...checklist, ppe: e.target.checked })}
                                style={{ width: '18px', height: '18px', accentColor: 'hsl(var(--color-primary))' }} />
                            <span>I am wearing required PPE</span>
                        </label>
                    </div>

                    {/* Section 3: Output */}
                    <div className="mb-6">
                        <label className="input-label">Work Output Description</label>
                        <p style={{ fontSize: '0.8rem', color: 'hsl(var(--color-text-muted))', marginBottom: '0.5rem' }}>
                            Be specific. What did you install or fix? (&gt;10 chars)
                        </p>
                        <textarea
                            className="input-field w-full"
                            rows={4}
                            placeholder="e.g. Installed 50m of cable tray at Zone A..."
                            value={output}
                            onChange={(e) => setOutput(e.target.value)}
                            style={{ resize: 'none' }}
                            disabled={!checklist.toolbox || !checklist.ppe}
                        />
                    </div>

                    {/* Section 4: Hours & Photo */}
                    <div className="mb-6" style={{ opacity: isOutputValid ? 1 : 0.5, pointerEvents: isOutputValid ? 'auto' : 'none', transition: 'opacity 0.3s' }}>
                        <label className="input-label">Hours Claimed</label>
                        <div className="input-group">
                            <input
                                type="number"
                                step="0.5"
                                min="0.5"
                                max="24"
                                className="input-field"
                                placeholder="0.0"
                                value={hours}
                                onChange={(e) => setHours(e.target.value)}
                            />
                        </div>

                        <label className="input-label mt-4">Site Photo Check</label>
                        <button type="button" className="btn btn-outline w-full" style={{ borderStyle: 'dashed' }}>
                            <Camera size={18} /> Capture Work Evidence
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-full"
                        disabled={!isOutputValid || !hours || !checklist.toolbox || !checklist.ppe}
                    >
                        Submit Report <Send size={18} />
                    </button>

                </form>
            </motion.div>
        </div>
    );
};

export default DailyReport;
