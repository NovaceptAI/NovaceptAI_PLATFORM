import React, { useState, useEffect, useRef } from 'react';
import './IntelligenceCore.css';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const IntelligenceCore = ({
    mode = 'homeFlow',
    anchorSelector = '.hero-section',
    secondarySelector = '.novalab-stack',
    anchorBias = { x: 0.78, y: 0.46 },
    startBias = { x: 0.78, y: 0.46 },
    roamRange = { x: 64, y: 54 },
    boundToAnchor = true,
    scrollDrift = { x: 0, y: 0 },
    handoffAfterSelector = '',
    handoffBias = { x: 0.84, y: 0.35 },
    handoffRoamRange = { x: 72, y: 56 },
}) => {
    const wrapperRef = useRef(null);
    const animRef = useRef(null);
    const [showTooltip, setShowTooltip] = useState(false);
    const [isCloudOpen, setIsCloudOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [answer, setAnswer] = useState('Ask about NovaLab, engines, or Novacept architecture.');

    /* mutable anim state – never triggers re-render */
    const state = useRef({
        x: 0, y: 0, scrollY: 0,
        phase: 0,
        freed: false,
    });

    const sessionIdRef = useRef(
        typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `session-${Date.now()}`
    );

    useEffect(() => {
        const s = state.current;

        s.freed = false;
        s.x = 0;
        s.y = 0;
        s.phase = mode === 'homeFlow' ? 0 : 1;
        s.scrollY = window.scrollY;

        const onScroll = () => { s.scrollY = window.scrollY; };

        const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

        const tick = (ts) => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            const t = ts / 1000;

            const wx =
                Math.sin(t * 0.23) * roamRange.x +
                Math.cos(t * 0.37) * (roamRange.x * 0.72) +
                Math.sin(t * 0.71) * (roamRange.x * 0.42) +
                Math.cos(t * 1.07) * (roamRange.x * 0.2);
            const wy =
                Math.cos(t * 0.19) * roamRange.y +
                Math.sin(t * 0.43) * (roamRange.y * 0.68) +
                Math.cos(t * 0.67) * (roamRange.y * 0.42) +
                Math.sin(t * 0.97) * (roamRange.y * 0.2);

            let targetX = w * 0.82;
            let targetY = h * 0.35;
            let ease = 0.03;
            let phase = 1;

            if (mode === 'homeFlow') {
                const hero = document.querySelector(anchorSelector);
                const sec2 = document.querySelector(secondarySelector);

                phase = 0;
                if (hero && sec2) {
                    const heroBottom = hero.offsetTop + hero.offsetHeight;
                    const transitionStart = heroBottom - h * 0.35;
                    const transitionEnd = sec2.offsetTop;
                    const range = Math.max(1, transitionEnd - transitionStart);
                    phase = clamp((s.scrollY - transitionStart) / range, 0, 1);
                }
                s.phase = phase;

                const centeredX = w / 2;
                const centeredY = w <= 768 ? h * 0.42 : h / 2;
                const maxScroll = document.documentElement.scrollHeight - h;
                const sf = maxScroll > 0 ? clamp(s.scrollY / maxScroll, 0, 1) : 0;
                const freeBaseX = w * (0.82 - sf * 0.08);
                const freeBaseY = h * (0.22 + sf * 0.48);
                const freePad = 40;
                const freeX = clamp(freeBaseX + wx, freePad, w - freePad);
                const freeY = clamp(freeBaseY + wy, freePad, h - freePad);

                targetX = centeredX + (freeX - centeredX) * phase;
                targetY = centeredY + (freeY - centeredY) * phase;
                ease = phase < 1 ? 0.06 : 0.015;

                if (!s.freed) {
                    s.x = centeredX;
                    s.y = centeredY;
                    if (phase > 0.05) s.freed = true;
                }
            } else {
                const anchor = document.querySelector(anchorSelector);
                const handoffSection = handoffAfterSelector ? document.querySelector(handoffAfterSelector) : null;
                const handoffActive = !!(
                    handoffSection &&
                    s.scrollY > handoffSection.offsetTop + handoffSection.offsetHeight * 0.85
                );
                if (anchor) {
                    const rect = anchor.getBoundingClientRect();
                    const pad = 42;
                    const usableMinX = rect.left + pad;
                    const usableMaxX = rect.right - pad;
                    const usableMinY = rect.top + pad;
                    const usableMaxY = rect.bottom - pad;
                    const activeRoamX = handoffActive ? handoffRoamRange.x : roamRange.x;
                    const activeRoamY = handoffActive ? handoffRoamRange.y : roamRange.y;
                    const driftX = handoffActive ? 0 : scrollDrift.x;
                    const driftY = handoffActive ? 0 : scrollDrift.y;
                    const baseX = handoffActive
                        ? w * handoffBias.x
                        : rect.left + rect.width * anchorBias.x;
                    const baseY = handoffActive
                        ? h * handoffBias.y
                        : rect.top + rect.height * anchorBias.y;
                    const wxActive =
                        Math.sin(t * 0.23) * activeRoamX +
                        Math.cos(t * 0.37) * (activeRoamX * 0.72) +
                        Math.sin(t * 0.71) * (activeRoamX * 0.42) +
                        Math.cos(t * 1.07) * (activeRoamX * 0.2);
                    const wyActive =
                        Math.cos(t * 0.19) * activeRoamY +
                        Math.sin(t * 0.43) * (activeRoamY * 0.68) +
                        Math.cos(t * 0.67) * (activeRoamY * 0.42) +
                        Math.sin(t * 0.97) * (activeRoamY * 0.2);
                    targetX = baseX + wxActive + s.scrollY * driftX;
                    targetY = baseY + wyActive + s.scrollY * driftY;

                    if (boundToAnchor && !handoffActive) {
                        targetX = clamp(targetX, usableMinX, usableMaxX);
                        targetY = clamp(targetY, usableMinY, usableMaxY);
                    } else {
                        targetX = clamp(targetX, pad, w - pad);
                        targetY = clamp(targetY, pad, h - pad);
                    }

                    if (!s.freed) {
                        const startX = rect.left + rect.width * startBias.x;
                        const startY = rect.top + rect.height * startBias.y;
                        if (boundToAnchor) {
                            s.x = clamp(startX, usableMinX, usableMaxX);
                            s.y = clamp(startY, usableMinY, usableMaxY);
                        } else {
                            s.x = clamp(startX, pad, w - pad);
                            s.y = clamp(startY, pad, h - pad);
                        }
                        s.freed = true;
                    }
                } else {
                    targetX = w * 0.82 + wx;
                    targetY = h * 0.35 + wy;
                    if (!s.freed) {
                        s.x = targetX;
                        s.y = targetY;
                        s.freed = true;
                    }
                }
                s.phase = 1;
            }

            s.x += (targetX - s.x) * ease;
            s.y += (targetY - s.y) * ease;

            if (wrapperRef.current) {
                wrapperRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
            }

            animRef.current = requestAnimationFrame(tick);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        animRef.current = requestAnimationFrame(tick);

        return () => {
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(animRef.current);
        };
    }, [mode, anchorSelector, secondarySelector, anchorBias.x, anchorBias.y, startBias.x, startBias.y, roamRange.x, roamRange.y, boundToAnchor, scrollDrift.x, scrollDrift.y, handoffAfterSelector, handoffBias.x, handoffBias.y, handoffRoamRange.x, handoffRoamRange.y]);

    useEffect(() => {
        let active = true;
        const show = () => {
            if (!active || state.current.phase < 0.9 || isCloudOpen) return;
            setShowTooltip(true);
            setTimeout(() => active && setShowTooltip(false), 3000);
        };
        const first = setTimeout(show, 5000);
        const loop = setInterval(show, 12000);
        return () => {
            active = false;
            clearTimeout(first);
            clearInterval(loop);
        };
    }, [isCloudOpen]);

    useEffect(() => {
        if (!isCloudOpen) return;

        const handleOutsidePointer = (event) => {
            const root = wrapperRef.current;
            if (!root) return;
            if (!root.contains(event.target)) {
                setIsCloudOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsCloudOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsidePointer);
        document.addEventListener('touchstart', handleOutsidePointer, { passive: true });
        window.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleOutsidePointer);
            document.removeEventListener('touchstart', handleOutsidePointer);
            window.removeEventListener('keydown', handleEscape);
        };
    }, [isCloudOpen]);

    const askCore = async (nextQuery) => {
        const trimmed = (nextQuery || '').trim();
        if (!trimmed) return;

        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/core/respond`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: trimmed, session_id: sessionIdRef.current }),
            });

            if (!response.ok) {
                throw new Error('Core request failed');
            }

            const data = await response.json();
            setAnswer(data.answer || 'I can only answer Novacept-specific questions.');
        } catch {
            setAnswer('Core is temporarily unavailable. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const submitCloud = (event) => {
        event.preventDefault();
        askCore(query);
    };

    const cloudExpanded = loading || answer.length > 96;

    return (
        <div className="intelligence-core-wrapper" ref={wrapperRef}>
            {isCloudOpen && (
                <div className={`core-cloud ${cloudExpanded ? 'expanded' : ''}`} role="dialog" aria-label="Novacept quick assistant">
                    <form className="core-cloud-form" onSubmit={submitCloud}>
                        <input
                            type="text"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Ask about Novacept"
                        />
                        <button type="submit" disabled={loading}>{loading ? '...' : 'Ask'}</button>
                    </form>

                    <div className="core-cloud-answer">{answer}</div>

                    <a href="/about" className="core-cloud-link">Need full support? Contact us.</a>
                </div>
            )}

            <button
                type="button"
                className="intelligence-core"
                onClick={() => setIsCloudOpen((prev) => !prev)}
                aria-label="Toggle Novacept quick assistant"
            >
                <div className="core-sphere">
                    <div className="core-glow"></div>
                </div>
                {!isCloudOpen && (
                    <div className={`core-tooltip${showTooltip ? ' visible' : ''}`}>
                        Ask me ✨
                    </div>
                )}
            </button>
        </div>
    );
};

export default IntelligenceCore;
