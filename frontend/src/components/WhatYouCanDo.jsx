import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './WhatYouCanDo.css';

const stackItems = [
    {
        label: 'NovaLab',
        detail: 'Intelligence operating layer',
        index: '01',
        status: 'In Development',
        statusTone: 'development',
        panelTitle: 'NovaLab architecture layer',
        panelText: 'Core runtime where context, knowledge, reasoning, orchestration, and evaluation are enforced as shared system logic.',
        focus: [
            'Shared system layers and governance',
            'Execution and orchestration primitives',
            'Cross-engine continuity'
        ],
        cta: 'Explore NovaLab',
        path: '/novalab'
    },
    {
        label: 'Engines',
        detail: 'Reasoning + execution systems',
        index: '02',
        status: 'Prototyping',
        statusTone: 'prototype',
        panelTitle: 'Modular engine systems',
        panelText: 'Domain-specific reasoning systems built inside NovaLab, each with explicit boundaries and evaluation logic.',
        focus: [
            'Domain-bound inference',
            'Reasoning integrity and traceability',
            'Composable execution across contexts'
        ],
        cta: 'View Engines',
        path: '/engines'
    },
    {
        label: 'Platforms',
        detail: 'Domain products powered by one or more engines',
        index: '03',
        status: 'Pre-launch',
        statusTone: 'prelaunch',
        panelTitle: 'Platform product surfaces',
        panelText: 'Operator-facing environments where NovaLab engines are deployed with domain constraints and continuity.',
        focus: [
            'Structured domain workflows',
            'Persistent context across sessions',
            'Integrated evaluation and controls'
        ],
        cta: 'View Platforms',
        path: '/platforms'
    },
    {
        label: 'Services',
        detail: 'Applied intelligence for real workflows',
        index: '04',
        status: 'Available',
        statusTone: 'available',
        panelTitle: 'Custom system deployments',
        panelText: 'Architecture design and implementation for organizations requiring structured intelligence in production workflows.',
        focus: [
            'Problem structuring and architecture design',
            'Engine integration and deployment',
            'Evaluation-led iteration cycles'
        ],
        cta: 'Contact Us',
        path: '/contact'
    }
];

const WhatYouCanDo = () => {
    const sectionRef = useRef(null);
    const [isInView, setIsInView] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsInView(true);
            },
            { threshold: 0.25 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const activeItem = stackItems[activeIndex];
    const pulseTop = stackItems.length > 1 ? (activeIndex / (stackItems.length - 1)) * 100 : 0;

    return (
        <section className="novalab-stack section" ref={sectionRef}>
            <div className="container">
                <div className="section-header">
                    <h2>The NovaLab Stack</h2>
                    <p className="text-large">One lab. Many outcomes.</p>
                    <p className="stack-lead">
                        NovaLab orchestrates engines, exposes them as platforms, and delivers them as services.
                    </p>
                    <p className="stack-platform-note">
                        We build domain platforms such as NovaStudy, NovaPets, and NovaMediFusion.
                    </p>
                </div>

                <div className="stack-body">
                    <div className={`stack-items ${isInView ? 'is-visible' : ''}`}>
                        <div className="stack-rail" aria-hidden="true">
                            <span className="stack-pulse" style={{ top: `calc(${pulseTop}% - 8px)` }} />
                        </div>
                        {stackItems.map((item, i) => (
                            <button
                                key={item.label}
                                type="button"
                                className={`stack-item ${activeIndex === i ? 'is-active' : ''}`}
                                style={{ '--stack-i': i }}
                                onClick={() => setActiveIndex(i)}
                                aria-pressed={activeIndex === i}
                            >
                                <div className="stack-index">{item.index}</div>
                                <div className="stack-content">
                                    <span className="stack-label">{item.label}</span>
                                    <span className="stack-separator">—</span>
                                    <span className="stack-detail">{item.detail}</span>
                                </div>
                                <span className={`stack-status ${item.statusTone}`}>{item.status}</span>
                                <div className="stack-line" />
                            </button>
                        ))}
                    </div>

                    <aside className={`stack-panel ${isInView ? 'is-visible' : ''}`} aria-live="polite">
                        <div className="stack-panel-header">
                            <span className="stack-panel-code">{activeItem.index}</span>
                            <span className="stack-panel-label">{activeItem.label}</span>
                        </div>
                        <h3>{activeItem.panelTitle}</h3>
                        <p>{activeItem.panelText}</p>
                        <ul>
                            {activeItem.focus.map((point) => (
                                <li key={`${activeItem.label}-${point}`}>{point}</li>
                            ))}
                        </ul>
                        <Link to={activeItem.path} className="stack-panel-cta">
                            {activeItem.cta} <span aria-hidden="true">→</span>
                        </Link>
                    </aside>
                </div>
            </div>
        </section>
    );
};

export default WhatYouCanDo;
