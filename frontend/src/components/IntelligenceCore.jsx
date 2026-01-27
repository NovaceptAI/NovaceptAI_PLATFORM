import React, { useState, useEffect } from 'react';
import './IntelligenceCore.css';

const IntelligenceCore = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;

            // Get all sections
            const heroSection = document.querySelector('.hero-section');
            const section2 = document.querySelector('.what-you-can-do');

            if (!heroSection || !section2) return;

            const heroTop = heroSection.offsetTop;
            const section2Top = section2.offsetTop;
            const section2Bottom = section2Top + section2.offsetHeight;

            // Start explosion immediately on first scroll in Hero
            if (scrollY < section2Top) {
                const progress = (scrollY - heroTop) / Math.max(1, section2Top - heroTop);
                setScrollProgress(Math.min(1, Math.max(0, progress)));
            }
            // In Section 2 - rings fully exploded, core remains
            else if (scrollY < section2Bottom) {
                setScrollProgress(1);
            }
            // Beyond Section 2 (prepare for 5 rings to appear)
            else {
                setScrollProgress(1); // Keep at 1 for now
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Calculate morph values based on scroll progress
    // Core stays same size or grows slightly
    const coreScale = 1 + (scrollProgress * 0.3); // Scale from 1 to 1.3
    
    // Keep core fully lit at all times
    const coreOpacity = 1;
    
    // Rings EXPLODE outward - expand dramatically
    const ringExpansion = 1 + (scrollProgress * 3); // Multiply size by 1 to 4x
    const ringOpacity = 1 - (scrollProgress * 1.2); // Fade out as they explode
    
    const ring1Size = 200 * ringExpansion;
    const ring2Size = 280 * ringExpansion;
    const ring3Size = 360 * ringExpansion;
    const ring4Size = 440 * ringExpansion;

    // Lower the core slightly in Section 1, then return to center by Section 2
    const heroOffset = 40 * (1 - scrollProgress); // px

    return (
        <div
            className="intelligence-core-wrapper"
            style={{
                transform: `translate(-50%, -50%) translateY(${heroOffset}px)`
            }}
        >
            <div 
                className="intelligence-core"
                style={{
                    transform: `scale(${coreScale})`,
                    opacity: coreOpacity,
                    transition: 'all 0.008s ease-out'
                }}
            >
                {/* Core sphere */}
                <div className="core-sphere">
                    <div className="core-glow"></div>
                </div>

                {/* Orbital rings - EXPAND/EXPLODE outward as we scroll */}
                <div 
                    className="orbit-ring orbit-1"
                    style={{
                        width: `${ring1Size}px`,
                        height: `${ring1Size}px`,
                        opacity: ringOpacity,
                        transition: 'all 0.008s ease-out'
                    }}
                ></div>
                <div 
                    className="orbit-ring orbit-2"
                    style={{
                        width: `${ring2Size}px`,
                        height: `${ring2Size}px`,
                        opacity: ringOpacity,
                        transition: 'all 0.008s ease-out'
                    }}
                ></div>
                <div 
                    className="orbit-ring orbit-3"
                    style={{
                        width: `${ring3Size}px`,
                        height: `${ring3Size}px`,
                        opacity: ringOpacity,
                        transition: 'all 0.008s ease-out'
                    }}
                ></div>
                <div 
                    className="orbit-ring orbit-4"
                    style={{
                        width: `${ring4Size}px`,
                        height: `${ring4Size}px`,
                        opacity: ringOpacity,
                        transition: 'all 0.008s ease-out'
                    }}
                ></div>
            </div>
        </div>
    );
};

export default IntelligenceCore;
