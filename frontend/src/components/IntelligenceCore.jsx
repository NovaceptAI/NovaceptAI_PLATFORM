import React, { useState, useEffect, useRef } from 'react';
import './IntelligenceCore.css';

const IntelligenceCore = () => {
    const wrapperRef = useRef(null);
    const ringsRef = useRef(null);
    const animRef = useRef(null);
    const [showTooltip, setShowTooltip] = useState(false);

    /* mutable anim state – never triggers re-render */
    const state = useRef({
        x: 0, y: 0, scrollY: 0,
        phase: 0,       /* 0 = orbit-locked, 1 = fully free */
        breakX: 0, breakY: 0, /* position when the ball breaks free */
        freed: false,
    });

    /* ---- main animation loop ---- */
    useEffect(() => {
        const s = state.current;

        const onScroll = () => { s.scrollY = window.scrollY; };

        const tick = (ts) => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            const t = ts / 1000;

            /* ---- compute phase (0→1) based on scroll vs section 2 ---- */
            const hero = document.querySelector('.hero-section');
            const sec2 = document.querySelector('.novalab-stack');

            let phase = 0;
            if (hero && sec2) {
                const heroBottom = hero.offsetTop + hero.offsetHeight;
                const transitionStart = heroBottom - h * 0.35; /* start blending before hero fully passes */
                const transitionEnd   = sec2.offsetTop;
                const range = Math.max(1, transitionEnd - transitionStart);
                phase = Math.max(0, Math.min(1, (s.scrollY - transitionStart) / range));
            }
            s.phase = phase;

            /* ---- Phase 0: centered orbit position ---- */
            /* On mobile, position core where the hero-right spacer sits (middle of viewport) */
            const centeredX = w / 2;
            const centeredY = w <= 768 ? h * 0.42 : h / 2;

            /* ---- Phase 1: free-wander position ---- */
            const wx =
                Math.sin(t * 0.23) * 38 +
                Math.cos(t * 0.37) * 28 +
                Math.sin(t * 0.71) * 18 +
                Math.cos(t * 1.07) * 9;
            const wy =
                Math.cos(t * 0.19) * 32 +
                Math.sin(t * 0.43) * 22 +
                Math.cos(t * 0.67) * 14 +
                Math.sin(t * 0.97) * 7;

            const maxScroll = document.documentElement.scrollHeight - h;
            const sf = maxScroll > 0 ? Math.min(s.scrollY / maxScroll, 1) : 0;
            const freeBaseX = w * (0.82 - sf * 0.08);
            const freeBaseY = h * (0.22 + sf * 0.48);
            const pad = 40;
            const freeX = Math.max(pad, Math.min(w - pad, freeBaseX + wx));
            const freeY = Math.max(pad, Math.min(h - pad, freeBaseY + wy));

            /* ---- blend between the two ---- */
            const targetX = centeredX + (freeX - centeredX) * phase;
            const targetY = centeredY + (freeY - centeredY) * phase;

            /* ease factor: snappier during transition, lazier when free */
            const ease = phase < 1 ? 0.06 : 0.015;

            if (!s.freed) {
                s.x = centeredX;
                s.y = centeredY;
                if (phase > 0.05) s.freed = true;
            }

            s.x += (targetX - s.x) * ease;
            s.y += (targetY - s.y) * ease;

            /* ---- apply positions ---- */
            if (wrapperRef.current) {
                wrapperRef.current.style.transform =
                    `translate3d(${s.x}px, ${s.y}px, 0)`;
            }

            /* ---- orbit ring fade/explosion ---- */
            if (ringsRef.current) {
                const expansion = 1 + phase * 3;        /* 1x → 4x */
                const ringOp    = Math.max(0, 1 - phase * 1.4);
                ringsRef.current.style.transform = `scale(${expansion})`;
                ringsRef.current.style.opacity    = ringOp;
            }

            animRef.current = requestAnimationFrame(tick);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        animRef.current = requestAnimationFrame(tick);

        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(animRef.current);
        };
    }, []);

    /* ---- periodic "Ask me" tooltip (only when freed) ---- */
    useEffect(() => {
        let active = true;
        const show = () => {
            if (!active || state.current.phase < 0.9) return;
            setShowTooltip(true);
            setTimeout(() => active && setShowTooltip(false), 3000);
        };
        const first = setTimeout(show, 5000);
        const loop  = setInterval(show, 12000);
        return () => { active = false; clearTimeout(first); clearInterval(loop); };
    }, []);

    /* placeholder click – future chatbot */
    const handleClick = () => {
        // TODO: open chatbot panel
    };

    return (
        <div className="intelligence-core-wrapper" ref={wrapperRef}>
            {/* Orbit rings — visible in Hero, fade on scroll */}
            <div className="orbit-rings" ref={ringsRef}>
                <div className="orbit-ring orbit-1"></div>
                <div className="orbit-ring orbit-2"></div>
                <div className="orbit-ring orbit-3"></div>
                <div className="orbit-ring orbit-4"></div>
            </div>

            <div className="intelligence-core" onClick={handleClick}>
                <div className="core-sphere">
                    <div className="core-glow"></div>
                </div>
                <div className={`core-tooltip${showTooltip ? ' visible' : ''}`}>
                    Ask me ✨
                </div>
            </div>
        </div>
    );
};

export default IntelligenceCore;
