import React from 'react';
import { Link } from 'react-router-dom';
import './NovaLab.css';

const provides = [
    {
        label: 'Cognitive Framework',
        detail: 'Context, knowledge, reasoning, orchestration, learning — shared across every engine.'
    },
    {
        label: 'Execution Pipelines',
        detail: 'Standardized runtime for intelligence workloads with consistent orchestration.'
    },
    {
        label: 'Grounding & Safety',
        detail: 'Shared rules for evidence quality, evaluation boundaries, and responsible output.'
    },
    {
        label: 'Composability',
        detail: 'Multiple domain engines can coordinate through the framework without losing boundaries.'
    }
];

const NovaLab = () => {
    return (
        <section className="novalab section" id="novalab">
            <div className="container">
                <div className="novalab-layout">
                    <div className="novalab-text">
                        <div className="eyebrow">The System</div>
                        <h2>
                            NovaLab is the shared intelligence system
                            operated by Novacept&nbsp;AI.
                        </h2>
                        <p className="novalab-lead">
                            It is the foundational runtime and governance environment where
                            domain-specific reasoning engines are built, executed, and evaluated.
                        </p>
                        <p className="novalab-note">
                            NovaLab is not a product or a brand — it is the system that makes
                            Novacept's engines consistent, composable, and governable.
                        </p>
                        <div className="novalab-cta">
                            <Link to="/engines" className="novalab-link">
                                Explore engines <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>

                    <div className="novalab-provides">
                        <div className="provides-label">NovaLab provides</div>
                        <div className="provides-list">
                            {provides.map((item, i) => (
                                <div key={item.label} className="provides-item" style={{ '--p-i': i }}>
                                    <div className="provides-index">{String(i + 1).padStart(2, '0')}</div>
                                    <div className="provides-content">
                                        <h3>{item.label}</h3>
                                        <p>{item.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NovaLab;
