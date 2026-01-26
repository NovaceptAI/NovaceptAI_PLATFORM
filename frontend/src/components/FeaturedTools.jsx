import React from 'react';
import './FeaturedTools.css';

const platforms = [
    {
        icon: '🐾',
        title: 'NovaPets',
        subtitle: 'Pet Care Intelligence',
        description: 'A care intelligence platform that helps pet parents make confident, consistent decisions — from nutrition and routines to long-term wellbeing — and improves through real-world feedback.',
        features: [
            'Reduces guesswork and anxiety',
            'Adapts to each pet over time',
            'Designed for daily, practical use'
        ],
        cta: 'Explore Pet Tech',
        link: '/pet-tech'
    },
    {
        icon: '🧠',
        title: 'Scoolish',
        subtitle: 'Self-Learning & Thinking Tools',
        description: 'A learning intelligence platform that helps individuals capture, structure, and reason through information — turning learning into understanding, not overload.',
        features: [
            'Improves retention and clarity',
            'Helps connect ideas over time',
            'Built for deep thinking, not surface consumption'
        ],
        cta: 'Explore Learning Tools',
        link: '/self-learning'
    }
];

const FeaturedTools = () => {
    return (
        <section className="featured-tools section" id="platforms">
            <div className="container">
                <div className="section-header">
                    <h2>One Intelligence. Multiple Platforms.</h2>
                    <p className="text-large">At the core of Novacept AI is a shared intelligence architecture. This architecture powers multiple platforms, each designed for a specific class of real-world problems.</p>
                    <p className="platform-intro">Today, this intelligence is available through:</p>
                </div>

                <div className="platforms-list">
                    {platforms.map((platform, index) => (
                        <div key={index} className="platform-card">
                            <div className="platform-header">
                                <span className="platform-icon">{platform.icon}</span>
                                <div className="platform-title-group">
                                    <p className="platform-subtitle">{platform.subtitle}</p>
                                    <h3>{platform.title}</h3>
                                </div>
                            </div>
                            <p className="platform-description">{platform.description}</p>
                            <ul className="platform-features">
                                {platform.features.map((feature, idx) => (
                                    <li key={idx}>{feature}</li>
                                ))}
                            </ul>
                            <a href={platform.link} className="platform-cta btn btn-secondary">
                                {platform.cta}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedTools;
