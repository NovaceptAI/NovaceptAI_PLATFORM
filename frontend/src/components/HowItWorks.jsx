import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import './HowItWorks.css';

const steps = [
    {
        number: '01',
        title: 'Capture'
    },
    {
        number: '02',
        title: 'Structure'
    },
    {
        number: '03',
        title: 'Interpret'
    },
    {
        number: '04',
        title: 'Act'
    },
    {
        number: '05',
        title: 'Learn'
    }
];

const TORUS_POINTS = 1600;

const createFieldState = (type) => {
    const positions = new Float32Array(TORUS_POINTS * 3);

    for (let i = 0; i < TORUS_POINTS; i += 1) {
        const u = Math.random() * Math.PI * 2;
        const v = Math.random() * Math.PI * 2;
        const noise = (Math.random() - 0.5) * 0.15;

        if (type === 'capture') {
            const ringR = 2.1 + noise * 0.2;
            const x = Math.cos(u) * ringR;
            const y = Math.sin(u) * ringR * 0.3;
            const z = Math.sin(v) * 0.12 + noise * 0.4;
            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;
            continue;
        }

        if (type === 'structure') {
            const layers = 8;
            const layer = Math.floor(Math.random() * layers);
            const radius = 0.5 + layer * 0.22;
            const angle = u;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const y = (layer - layers / 2) * 0.2 + noise * 0.05;
            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;
            continue;
        }

        if (type === 'interpret') {
            const size = 1.3;
            const face = Math.floor(Math.random() * 6);
            const a = (Math.random() - 0.5) * size * 2;
            const b = (Math.random() - 0.5) * size * 2;
            let x = a;
            let y = b;
            let z = size;
            if (face === 1) z = -size;
            if (face === 2) { x = size; z = b; y = a; }
            if (face === 3) { x = -size; z = b; y = a; }
            if (face === 4) { y = size; z = b; x = a; }
            if (face === 5) { y = -size; z = b; x = a; }
            positions[i * 3] = x + noise * 0.2;
            positions[i * 3 + 1] = y + noise * 0.2;
            positions[i * 3 + 2] = z + noise * 0.2;
            continue;
        }

        if (type === 'act') {
            const head = Math.random() > 0.65;
            if (head) {
                // Filled triangle head (2D)
                const tipX = 1.9;
                const baseX = 1.1;
                const baseY = 0.7;
                const r1 = Math.random();
                const r2 = Math.random();
                const sqrtR1 = Math.sqrt(r1);
                const y = (1 - sqrtR1) * 0 + sqrtR1 * ((1 - r2) * baseY + r2 * -baseY);
                const x = (1 - sqrtR1) * tipX + sqrtR1 * baseX;
                positions[i * 3] = x;
                positions[i * 3 + 1] = y;
                positions[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
            } else {
                // Shaft line
                positions[i * 3] = -1.8 + Math.random() * 2.4;
                positions[i * 3 + 1] = (Math.random() - 0.5) * 0.08;
                positions[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
            }
            continue;
        }

        if (type === 'learn') {
            const bulb = Math.random() > 0.2;
            if (bulb) {
                const r = 1.3 + Math.random() * 0.35;
                const x = Math.cos(u) * r;
                const y = Math.sin(v) * r;
                const z = Math.sin(u) * r;
                positions[i * 3] = x;
                positions[i * 3 + 1] = y;
                positions[i * 3 + 2] = z;
            } else {
                positions[i * 3] = (Math.random() - 0.5) * 0.3;
                positions[i * 3 + 1] = -1.6 + Math.random() * 0.4;
                positions[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
            }
            continue;
        }
    }

    return positions;
};

const FlowField = ({ progress }) => {
    const pointsRef = useRef(null);
    const states = useMemo(
        () => ({
            capture: createFieldState('capture'),
            structure: createFieldState('structure'),
            interpret: createFieldState('interpret'),
            act: createFieldState('act'),
            learn: createFieldState('learn')
        }),
        []
    );

    useFrame(({ clock }) => {
        if (!pointsRef.current) return;
        const time = clock.getElapsedTime();

        const t = Math.min(1, Math.max(0, progress));
        const phase = Math.min(4, Math.floor(t * 5));
        const phaseT = (t * 5) - phase;
        const holdFrac = 2 / 4;
        const localT = Math.min(1, Math.max(0, (phaseT - holdFrac) / (1 - holdFrac)));

        const keys = ['capture', 'structure', 'interpret', 'act', 'learn'];
        const fromKey = keys[phase];
        const toKey = keys[Math.min(4, phase + 1)];

        const from = states[fromKey];
        const to = states[toKey];

        const attr = pointsRef.current.geometry.attributes.position;
        for (let i = 0; i < TORUS_POINTS; i += 1) {
            const i3 = i * 3;
            const ox = from[i3];
            const oy = from[i3 + 1];
            const oz = from[i3 + 2];

            const tx = to[i3];
            const ty = to[i3 + 1];
            const tz = to[i3 + 2];

            const wobble = Math.sin(time * 1.2 + i * 0.02) * 0.015;

            attr.array[i3] = ox + (tx - ox) * localT + wobble;
            attr.array[i3 + 1] = oy + (ty - oy) * localT + wobble;
            attr.array[i3 + 2] = oz + (tz - oz) * localT;
        }
        attr.needsUpdate = true;

        if (pointsRef.current.material) {
            const sizes = [0.028, 0.026, 0.024, 0.03, 0.032];
            const opacities = [0.55, 0.6, 0.65, 0.7, 0.75];
            pointsRef.current.material.size = sizes[phase];
            pointsRef.current.material.opacity = opacities[phase];
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    array={states.capture}
                    count={TORUS_POINTS}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                color="#C4B5D6"
                size={0.03}
                sizeAttenuation
                transparent
                opacity={0.65}
            />
        </points>
    );
};

const HowItWorks = () => {
    const sectionRef = useRef(null);
    const [isPowered, setIsPowered] = useState(false);
    const [loopProgress, setLoopProgress] = useState(0);

    useEffect(() => {
        const updatePowerState = () => {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();
            const core = document.querySelector('.intelligence-core');
            const coreRect = core?.getBoundingClientRect();
            const center = coreRect ? coreRect.top + coreRect.height / 2 : window.innerHeight * 0.5;
            const inView = rect.top <= center && rect.bottom >= center;
            setIsPowered(inView);

        };

        window.addEventListener('scroll', updatePowerState, { passive: true });
        window.addEventListener('resize', updatePowerState);
        updatePowerState();

        return () => {
            window.removeEventListener('scroll', updatePowerState);
            window.removeEventListener('resize', updatePowerState);
        };
    }, []);

    useEffect(() => {
        let rafId;
        const duration = 20000;
        const tick = (time) => {
            const progress = (time % duration) / duration;
            setLoopProgress(progress);
            rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, []);

    return (
        <section className={`how-it-works section ${isPowered ? 'is-powered' : ''}`} ref={sectionRef}>
            <div className="container container-large">
                <div className="section-header">
                    <h2>How Intelligence Flows</h2>
                    <p className="text-large">Across all platforms, intelligence follows the same lifecycle:</p>
                </div>
                <div className="flow-labels flow-labels-top">
                    {steps.slice(0, 2).map((step, index) => (
                        <span
                            key={step.title}
                            className={`flow-label ${Math.round(loopProgress * 4) === index ? 'active' : ''}`}
                        >
                            {step.title}
                        </span>
                    ))}
                </div>
                <div className="flow-field">
                    <Canvas
                        camera={{ position: [0, 0, 6], fov: 45 }}
                        dpr={1}
                        frameloop="always"
                        gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
                    >
                        <ambientLight intensity={0.6} />
                        <pointLight position={[3, 3, 4]} intensity={1.2} color="#C4B5D6" />
                        <mesh>
                            <sphereGeometry args={[0.35, 32, 32]} />
                            <meshPhysicalMaterial color="#C4B5D6" emissive="#C4B5D6" emissiveIntensity={0.7} transparent opacity={0.7} />
                        </mesh>
                        <FlowField progress={loopProgress} />
                    </Canvas>
                </div>
                <div className="flow-labels">
                    {steps.map((step, index) => (
                        <span
                            key={step.title}
                            className={`flow-label ${Math.round(loopProgress * 4) === index ? 'active' : ''}`}
                        >
                            {step.title}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
