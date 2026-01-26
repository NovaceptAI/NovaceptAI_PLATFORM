import React, { useEffect } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import WhatYouCanDo from './WhatYouCanDo';
import FeaturedTools from './FeaturedTools';
import AIEngines from './AIEngines';
import HowItWorks from './HowItWorks';
import WhyNovacept from './WhyNovacept';
import BuiltToExtend from './BuiltToExtend';
import ClosingCTA from './ClosingCTA';
import Footer from './Footer';
import './LandingPage.css';

const LandingPage = () => {
    useEffect(() => {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe all sections
        const sections = document.querySelectorAll('.scroll-animate');
        sections.forEach(section => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="landing-page">
            <Navbar />
            <Hero />
            <WhatYouCanDo />
            <FeaturedTools />
            <AIEngines />
            <HowItWorks />
            <WhyNovacept />
            <BuiltToExtend />
            <ClosingCTA />
            <Footer />
        </div>
    );
};

export default LandingPage;
