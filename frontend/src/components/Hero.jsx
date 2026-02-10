import React from 'react';
import './Hero.css';
import IntelligenceCore from './IntelligenceCore';
import TerminalScreen from './TerminalScreen';

const Hero = () => {
    return (
        <section className="hero hero-section">
            <IntelligenceCore />
            <TerminalScreen />
            
            <div className="hero-background">
                <div className="radial-glow"></div>
            </div>

            <div className="container container-large">
                <div className="hero-content">
                    <div className="hero-left animate-in">
                        <p className="eyebrow">NOVACEPT AI</p>
                        <h1>Intelligence Designed for Discovery</h1>
                    </div>

                    <div className="hero-right">
                        {/* Core is now fixed globally */}
                    </div>

                    <div className="hero-bottom animate-in">
                        <p className="hero-subheadline text-large">
                            An intelligence ecosystem for building, reasoning, and creating across domains.
                        </p>
                        <p className="hero-sub-subline">
                            Powered by NovaLab — our domain-agnostic intelligence operating system.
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
