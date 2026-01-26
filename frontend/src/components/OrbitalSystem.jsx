import React, { useEffect, useRef } from 'react';
import './OrbitalSystem.css';

/**
 * Phase 1: Chaotic Orbits + Central Gravity Well
 * 
 * This component renders a continuous animation representing
 * uncertain intelligence gradually stabilizing.
 * 
 * Visual elements:
 * - Central gravity well (static, glowing sphere)
 * - Multiple orbital paths (rotating at different speeds)
 * - Subtle chaos/wobble in orbit paths
 */

const OrbitalSystem = ({ phase = 'chaotic' }) => {
    const canvasRef = useRef(null);
    const animationRef = useRef(null);
    const timeRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
        let height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
        
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

        // Configuration
        const centerX = width / (2 * window.devicePixelRatio);
        const centerY = height / (2 * window.devicePixelRatio);
        
        // Gravity well config
        const gravityWell = {
            x: centerX,
            y: centerY,
            radius: 40,
            glowRadius: 60
        };

        // Orbit configurations (different speeds, radii)
        const orbits = [
            { radius: 100, speed: 0.3, wobble: 0.15, thickness: 1, opacity: 0.3 },
            { radius: 140, speed: -0.4, wobble: 0.2, thickness: 0.8, opacity: 0.25 },
            { radius: 180, speed: 0.25, wobble: 0.18, thickness: 1.2, opacity: 0.35 },
            { radius: 220, speed: -0.35, wobble: 0.12, thickness: 0.9, opacity: 0.28 },
            { radius: 260, speed: 0.2, wobble: 0.22, thickness: 1, opacity: 0.3 }
        ];

        // Animation loop
        const animate = () => {
            timeRef.current += 0.016; // ~60fps
            const time = timeRef.current;

            // Clear canvas
            ctx.clearRect(0, 0, width / window.devicePixelRatio, height / window.devicePixelRatio);

            // Draw orbits (chaotic paths)
            orbits.forEach((orbit, index) => {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(196, 181, 214, ${orbit.opacity})`;
                ctx.lineWidth = orbit.thickness;

                // Draw orbital path with wobble
                for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
                    // Add wobble using sin wave
                    const wobbleOffset = Math.sin(angle * 3 + time * orbit.speed) * orbit.wobble * 10;
                    const currentRadius = orbit.radius + wobbleOffset;
                    
                    const x = gravityWell.x + Math.cos(angle + time * orbit.speed) * currentRadius;
                    const y = gravityWell.y + Math.sin(angle + time * orbit.speed) * currentRadius;

                    if (angle === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }

                ctx.closePath();
                ctx.stroke();

                // Draw a small moving particle on each orbit
                const particleAngle = time * orbit.speed * 2;
                const wobbleOffset = Math.sin(particleAngle * 3 + time * orbit.speed) * orbit.wobble * 10;
                const particleRadius = orbit.radius + wobbleOffset;
                const particleX = gravityWell.x + Math.cos(particleAngle) * particleRadius;
                const particleY = gravityWell.y + Math.sin(particleAngle) * particleRadius;

                ctx.beginPath();
                ctx.arc(particleX, particleY, 2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(196, 181, 214, ${orbit.opacity + 0.2})`;
                ctx.fill();
            });

            // Draw central gravity well (last, so it's on top)
            // Outer glow
            const gradient = ctx.createRadialGradient(
                gravityWell.x, gravityWell.y, 0,
                gravityWell.x, gravityWell.y, gravityWell.glowRadius
            );
            gradient.addColorStop(0, 'rgba(196, 181, 214, 0.15)');
            gradient.addColorStop(0.5, 'rgba(196, 181, 214, 0.05)');
            gradient.addColorStop(1, 'rgba(196, 181, 214, 0)');

            ctx.beginPath();
            ctx.arc(gravityWell.x, gravityWell.y, gravityWell.glowRadius, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();

            // Core sphere
            ctx.beginPath();
            ctx.arc(gravityWell.x, gravityWell.y, gravityWell.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(196, 181, 214, 0.12)';
            ctx.fill();

            // Inner glow
            const innerGradient = ctx.createRadialGradient(
                gravityWell.x, gravityWell.y, 0,
                gravityWell.x, gravityWell.y, gravityWell.radius
            );
            innerGradient.addColorStop(0, 'rgba(196, 181, 214, 0.25)');
            innerGradient.addColorStop(1, 'rgba(196, 181, 214, 0.05)');

            ctx.beginPath();
            ctx.arc(gravityWell.x, gravityWell.y, gravityWell.radius, 0, Math.PI * 2);
            ctx.fillStyle = innerGradient;
            ctx.fill();

            animationRef.current = requestAnimationFrame(animate);
        };

        // Start animation
        animate();

        // Handle resize
        const handleResize = () => {
            width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
            window.removeEventListener('resize', handleResize);
        };
    }, [phase]);

    return (
        <canvas 
            ref={canvasRef} 
            className="orbital-system-canvas"
            aria-label="Intelligence visualization showing stabilizing orbital patterns"
        />
    );
};

export default OrbitalSystem;
