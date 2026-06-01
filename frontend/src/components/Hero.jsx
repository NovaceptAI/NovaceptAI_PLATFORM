import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';
import TerminalScreen from './TerminalScreen';
import { Link } from 'react-router-dom';

const Hero = () => {
    const heroRef = useRef(null);
    const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
    const [videoReady, setVideoReady] = useState(false);

    useEffect(() => {
        const node = heroRef.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoadVideo(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="hero hero-section" ref={heroRef}>
            <TerminalScreen />
            
            <div className="hero-background">
                {shouldLoadVideo && (
                <video
                    className={`hero-video ${videoReady ? 'is-ready' : ''}`}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    onCanPlay={() => setVideoReady(true)}
                >
                    <source src="/AI_Infrastructure_Background_Video_Generation.mp4" type="video/mp4" />
                </video>
                )}
                <div className="hero-video-overlay"></div>
                <div className="radial-glow"></div>
            </div>

            <div className="container container-large">
                <div className="hero-content">
                    <div className="hero-left animate-in">
                        <p className="eyebrow">NOVACEPT AI</p>
                        <h1>Intelligence Designed for Discovery</h1>
                    </div>

                    <div className="hero-right">
                        {/* Core floats freely as a wandering ball */}
                    </div>

                    <div className="hero-bottom animate-in">
                        <p className="hero-subheadline text-large">
                            An intelligence ecosystem for building, reasoning, and creating across domains.
                        </p>
                        <p className="hero-sub-subline">
                            Powered by NovaLab — our domain-agnostic intelligence operating system.
                        </p>
                        <div className="hero-ctas">
                            <Link to="/launch" className="btn btn-primary">Join Early Access</Link>
                            <Link to="/platforms" className="btn btn-secondary">Explore Platforms</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
