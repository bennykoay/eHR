import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MOCK_JOBS = [
    { id: 'JOB-2023-001', site: 'KKS Plant A', task: 'Pipe Maintenance', status: 'active', date: '2025-12-18' },
    { id: 'JOB-2023-002', site: 'K&L Workshop', task: 'Motor Repair', status: 'pending', date: '2025-12-19' },
    { id: 'JOB-2023-003', site: 'Site B - Generator', task: 'Oil Change', status: 'completed', date: '2025-12-15' },
];

const Dashboard = () => {
    const navigate = useNavigate();

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'hsl(var(--color-primary))';
            case 'completed': return 'hsl(var(--color-success))';
            default: return 'hsl(var(--color-text-muted))';
        }
    };

    return (
        <div className="container" style={{ paddingBottom: '5rem' }}>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="flex justify-between items-center mt-4 mb-6" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>My Jobs</h1>
                        <p style={{ color: 'hsl(var(--color-text-muted))' }}>Assigned Tasks</p>
                    </div>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'hsl(var(--color-surface))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontWeight: 700, color: 'hsl(var(--color-primary))' }}>BK</span>
                    </div>
                </div>

                {MOCK_JOBS.map((job) => (
                    <div key={job.id} className="card mb-6" onClick={() => job.status === 'active' || job.status === 'pending' ? navigate(`/report/${job.id}`) : null} style={{ cursor: 'pointer' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '0.8rem', color: 'hsl(var(--color-text-muted))', fontWeight: 600 }}>{job.id}</span>
                            <span style={{
                                fontSize: '0.75rem',
                                padding: '2px 8px',
                                borderRadius: 'var(--radius-full)',
                                background: `color-mix(in srgb, ${getStatusColor(job.status)} 20%, transparent)`,
                                color: getStatusColor(job.status),
                                fontWeight: 700,
                                textTransform: 'uppercase'
                            }}>
                                {job.status}
                            </span>
                        </div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.25rem' }}>{job.site}</h3>
                        <p style={{ color: 'hsl(var(--color-text-muted))', marginBottom: '1rem' }}>{job.task}</p>

                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: 'hsl(var(--color-text-muted))' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <Clock size={16} /> {job.date}
                            </div>
                        </div>

                        {job.status !== 'completed' ? (
                            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'hsl(var(--color-primary))', fontWeight: 600 }}>
                                Submit Daily Report <ArrowRight size={16} />
                            </div>
                        ) : (
                            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'hsl(var(--color-success))', fontWeight: 600 }}>
                                Report Submitted <CheckCircle size={16} />
                            </div>
                        )}
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default Dashboard;
