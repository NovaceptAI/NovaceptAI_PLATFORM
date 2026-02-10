import React, { useEffect, useRef, useState } from 'react';
import './WhatYouCanDo.css';

const stackItems = [
    {
        label: 'NovaLab',
        detail: 'Intelligence operating layer',
        index: '01'
    },
    {
        label: 'Engines',
        detail: 'Reasoning + execution systems',
        index: '02'
    },
    {
        label: 'Tools',
        detail: 'UI experiences that plug into engines',
        index: '03'
    },
    {
        label: 'Services',
        detail: 'Applied intelligence for real workflows',
        index: '04'
    }
];

const WhatYouCanDo = () => {
    const sectionRef = useRef(null);
    const [isInView, setIsInView] = useState(false);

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

    return (
        <section className="novalab-stack section" ref={sectionRef}>
            <div className="container">
                <div className="section-header">
                    <h2>The NovaLab Stack</h2>
                    <p className="text-large">One lab. Many outcomes.</p>
                    <p className="stack-lead">
                        NovaLab orchestrates engines, exposes them as tools, and delivers them as services.
                    </p>
                </div>

                <div className={`stack-items ${isInView ? 'is-visible' : ''}`}>
                    {stackItems.map((item, i) => (
                        <div
                            key={item.label}
                            className="stack-item"
                            style={{ '--stack-i': i }}
                        >
                            <div className="stack-index">{item.index}</div>
                            <div className="stack-content">
                                <span className="stack-label">{item.label}</span>
                                <span className="stack-separator">—</span>
                                <span className="stack-detail">{item.detail}</span>
                            </div>
                            <div className="stack-line" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhatYouCanDo;
