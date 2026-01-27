import React, { useState, useEffect } from 'react';
import './TerminalScreen.css';

const TerminalScreen = () => {
    const [visibleLines, setVisibleLines] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    
    const commands = [
        { type: 'command', text: '$ initialize context_engine' },
        { type: 'output', text: '✓ Context Engine initialized' },
        { type: 'output', text: '  Loading domain knowledge...' },
        { type: 'command', text: '$ start knowledge_retrieval --mode=adaptive' },
        { type: 'output', text: '✓ Knowledge retrieval active' },
        { type: 'output', text: '  Indexing: 2.4M documents' },
        { type: 'command', text: '$ activate reasoning_engine --complexity=high' },
        { type: 'output', text: '✓ Reasoning engine active' },
        { type: 'output', text: '  Analyzing patterns...' },
        { type: 'command', text: '$ orchestrate intelligence_flow' },
        { type: 'output', text: '✓ Orchestration layer ready' },
        { type: 'output', text: '  Coordinating 5 engines...' },
        { type: 'command', text: '$ enable continuous_learning' },
        { type: 'output', text: '✓ Learning engine active' },
        { type: 'output', text: '  Feedback loop established' },
        { type: 'command', text: '$ status --all' },
        { type: 'output', text: '✓ All systems operational' }
    ];

    useEffect(() => {
        const handleScroll = () => {
            const heroSection = document.querySelector('.hero-section');
            if (!heroSection) return;
            
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            const scrollY = window.scrollY;
            
            // Hide terminal when scrolling past hero section
            setIsVisible(scrollY < heroBottom - window.innerHeight * 0.3);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setVisibleLines(prev => {
                if (prev < commands.length) {
                    return prev + 1;
                }
                return 0; // Loop back
            });
        }, 1200);

        return () => clearInterval(interval);
    }, [commands.length]);

    if (!isVisible) return null;

    return (
        <div className="terminal-screen">
            <div className="terminal-content">
                {commands.slice(0, visibleLines).map((line, index) => (
                    <div key={index} className={`terminal-line ${line.type}`}>
                        {line.text}
                    </div>
                ))}
                <div className="terminal-cursor"></div>
            </div>
        </div>
    );
};

export default TerminalScreen;
