import React, { useState, useRef, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const visualizationRef = useRef(null);

    const techDepartments = [
        {
            id: 'pet-tech',
            title: 'Pet Tech',
            description: 'Smart pet care & health monitoring',
            link: '/pet-tech',
            position: 'top-left',
            icon: '🐾'
        },
        {
            id: 'learning-tech',
            title: 'Self-Learning Tech',
            description: 'Adaptive learning & skill development',
            link: '/self-learning',
            position: 'top-right',
            icon: '🧠'
        },
        {
            id: 'health-tech',
            title: 'Health Tech',
            description: 'Medical AI & wellness solutions',
            link: '/health-tech',
            position: 'bottom-left',
            icon: '⚕️'
        },
        {
            id: 'smart-living',
            title: 'Smart Living',
            description: 'Home automation & IoT',
            link: '/smart-living',
            position: 'bottom-right',
            icon: '🏠'
        }
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (visualizationRef.current && !visualizationRef.current.contains(event.target) && isExpanded) {
                setIsExpanded(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isExpanded]);

    const handleCircleClick = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <section className="hero">
            <div className="hero-background">
                <div className="radial-glow"></div>
            </div>

            <div className="container container-large">
                <div className="hero-content">
                    <div className="hero-left animate-in">
                        <p className="eyebrow">NOVACEPT AI</p>
                        <h1>Intelligence Designed for Discovery</h1>
                    </div>

                    <div className="hero-right" ref={visualizationRef}>
                        <div 
                            className={`ai-visualization ${isExpanded ? 'expanded' : ''}`}
                            onClick={handleCircleClick}
                            role="button"
                            tabIndex={0}
                            onKeyPress={(e) => e.key === 'Enter' && handleCircleClick()}
                        >
                            <div className="orbit-ring orbit-1"></div>
                            <div className="orbit-ring orbit-2"></div>
                            <div className="orbit-ring orbit-3"></div>
                            <div className="orbit-ring orbit-4"></div>
                            <div className="core-sphere">
                                <div className="core-glow"></div>
                            </div>

                            {/* Tech Department Cards */}
                            {isExpanded && (
                                <div className="tech-cards">
                                    {techDepartments.map((dept) => (
                                        <a
                                            key={dept.id}
                                            href={dept.link}
                                            className={`tech-card ${dept.position}`}
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <span className="card-icon">{dept.icon}</span>
                                            <h3>{dept.title}</h3>
                                            <p>{dept.description}</p>
                                        </a>
                                    ))}
                                    
                                    {/* Connecting Lines */}
                                    <div className="connector-line line-top-left"></div>
                                    <div className="connector-line line-top-right"></div>
                                    <div className="connector-line line-bottom-left"></div>
                                    <div className="connector-line line-bottom-right"></div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="hero-bottom animate-in">
                        <p className="hero-subheadline text-large">
                            An AI-powered research and learning platform that adapts to how you think, organize, and create.
                        </p>
                        <div className="hero-ctas">
                            <a href="#platform" className="btn btn-primary">Launch Platform</a>
                            <a href="#tools" className="btn btn-secondary">Explore Tools</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
