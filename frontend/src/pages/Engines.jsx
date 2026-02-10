import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Engines.css';

const frameworkLayers = [
    {
        name: 'Context',
        description: 'Persistent state, environmental signals, and scoped task memory.'
    },
    {
        name: 'Knowledge',
        description: 'Grounded references, evidence links, and domain primitives.'
    },
    {
        name: 'Reasoning',
        description: 'Structured inference with explicit objectives and constraints.'
    },
    {
        name: 'Orchestration',
        description: 'Task coordination, delegation, and system-level routing.'
    },
    {
        name: 'Learning',
        description: 'Feedback incorporation and performance calibration over time.'
    }
];

const enginesData = [
    {
        name: 'ATOM',
        title: 'Research & Knowledge Intelligence',
        definition: 'Structures inquiry, evidence, and synthesis for complex knowledge domains.',
        paragraphs: [
            'ATOM reasons about sources, claims, and the structure of evidence. It focuses on how knowledge is formed, validated, and revised over time, rather than simply retrieving facts.',
            'It differs from generic tools by enforcing explicit provenance, uncertainty, and analytical boundaries. It does not assume a single answer; it manages competing hypotheses and evolving evidence.',
            'It exists as a distinct engine because research requires disciplined epistemology and traceability. Those constraints shape how reasoning is performed and evaluated.'
        ],
        domains: [
            'Scientific literature analysis',
            'Regulatory research',
            'Technical due diligence',
            'Policy review'
        ]
    },
    {
        name: 'AURUM',
        title: 'Financial & Decision Intelligence',
        definition: 'Models decisions under constraints, value tradeoffs, and risk exposure.',
        paragraphs: [
            'AURUM reasons about capital allocation, risk sensitivity, and decision structures. It focuses on how choices propagate through time, constraints, and uncertainty.',
            'It differs from generic tools by enforcing financial logic, auditability, and decision accountability. Outputs are evaluated against structured objectives and domain-specific limits.',
            'It exists as a distinct engine because financial reasoning must be consistent, bounded, and explicit about assumptions. The evaluation logic is integral to the engine design.'
        ],
        domains: [
            'Portfolio structuring',
            'Scenario analysis',
            'Capital planning',
            'Financial governance'
        ]
    },
    {
        name: 'VITA',
        title: 'Biological & Health Intelligence',
        definition: 'Reasons about biological systems, health constraints, and safety-critical interpretation.',
        paragraphs: [
            'VITA reasons about biological mechanisms, clinical constraints, and physiological interactions. It maintains strict boundaries around safety, evidence quality, and domain context.',
            'It differs from generic tools by requiring grounded biological reasoning and cautious evaluation. The engine is designed to avoid overreach and to reflect biological uncertainty.',
            'It exists as a distinct engine because health reasoning demands controlled inference and domain-specific validation rules.'
        ],
        domains: [
            'Clinical decision support contexting',
            'Bioinformatics interpretation',
            'Health risk stratification',
            'Biomedical research review'
        ]
    },
    {
        name: 'NUTRA',
        title: 'Nutrition & Food Systems Intelligence',
        definition: 'Reasons about nutrition, food systems, and metabolic constraints.',
        paragraphs: [
            'NUTRA reasons across nutrient interactions, dietary frameworks, and food supply contexts. It structures reasoning around metabolism, intake variability, and population constraints.',
            'It differs from generic tools by aligning outputs to nutritional science and systemic food considerations, not isolated recommendations. It enforces context and tradeoff awareness.',
            'It exists as a distinct engine because nutrition is not a single domain; it spans biology, systems, and behavioral constraints that must be co-reasoned.'
        ],
        domains: [
            'Nutrition program design',
            'Dietary analysis',
            'Food systems planning',
            'Metabolic research synthesis'
        ]
    },
    {
        name: 'MOTUS',
        title: 'Performance & Movement Intelligence',
        definition: 'Reasons about movement, adaptation, and performance constraints.',
        paragraphs: [
            'MOTUS reasons about biomechanics, training progression, and performance adaptation. It focuses on causal structure in movement systems and the limits of safe progression.',
            'It differs from generic tools by enforcing mechanical plausibility and controlled progression logic. It emphasizes measurable constraints and prevents over-generalization.',
            'It exists as a distinct engine because movement reasoning requires mechanical rigor and context-specific interpretation.'
        ],
        domains: [
            'Biomechanics analysis',
            'Training load planning',
            'Injury risk framing',
            'Performance diagnostics'
        ]
    },
    {
        name: 'LOGOS',
        title: 'Reasoning & Ethics Intelligence',
        definition: 'Formalizes reasoning integrity, ethical constraints, and normative evaluation.',
        paragraphs: [
            'LOGOS reasons about argument structure, consistency, and ethical boundaries. It provides a disciplined layer for evaluating whether reasoning is coherent and acceptable.',
            'It differs from generic tools by making reasoning quality and ethical constraints explicit, not implicit. The engine is designed to surface conflicts, not smooth them over.',
            'It exists as a distinct engine because ethical and logical constraints must be verifiable and independent of domain preferences.'
        ],
        domains: [
            'Policy review',
            'Compliance reasoning',
            'Ethical impact analysis',
            'Governance frameworks'
        ]
    },
    {
        name: 'NEXUS',
        title: 'Orchestration & Context Intelligence',
        definition: 'Manages system-level context, coordination, and cross-engine alignment.',
        paragraphs: [
            'NEXUS reasons about how tasks are structured across engines, what context should persist, and how outputs should be coordinated. It is the system integrative layer.',
            'It differs from generic tools by treating coordination as a first-class reasoning task with explicit objectives and boundaries.',
            'It exists as a distinct engine because orchestration has its own logic and failure modes that require dedicated evaluation.'
        ],
        domains: [
            'Multi-domain program planning',
            'System-level synthesis',
            'Cross-disciplinary task coordination',
            'Persistent context governance'
        ]
    }
];

const engineColors = {
    ATOM: '#8B9CFF',
    AURUM: '#FFD166',
    VITA: '#06FFA5',
    NUTRA: '#FF9B71',
    MOTUS: '#FF6B9D',
    LOGOS: '#C4B5D6',
    NEXUS: '#A0D2FF'
};

const HeroSchematic = () => {
    const [hoveredEngine, setHoveredEngine] = useState(null);
    const [hoveredLayer, setHoveredLayer] = useState(null);
    const [pulses, setPulses] = useState([]);
    const pulseId = useRef(0);

    // Emit signal pulses periodically
    useEffect(() => {
        const interval = setInterval(() => {
            const engineIndex = Math.floor(Math.random() * enginesData.length);
            const layerIndex = Math.floor(Math.random() * frameworkLayers.length);
            pulseId.current += 1;
            setPulses((prev) => [
                ...prev.slice(-6),
                { id: pulseId.current, engine: engineIndex, layer: layerIndex }
            ]);
        }, 1800);
        return () => clearInterval(interval);
    }, []);

    const removePulse = useCallback((id) => {
        setPulses((prev) => prev.filter((p) => p.id !== id));
    }, []);

    return (
        <div className="hero-schematic" role="img" aria-label="NovaLab architecture: 5 shared layers and 7 domain engines">
            {/* Shared Layers — horizontal foundation */}
            <div className="schematic-label">Shared Layers</div>
            <div className="schematic-foundation">
                {frameworkLayers.map((layer, i) => (
                    <div
                        key={layer.name}
                        className={`schematic-layer ${hoveredLayer === i ? 'is-lit' : ''} ${hoveredEngine !== null ? 'has-signal' : ''}`}
                        style={{ '--layer-i': i }}
                        onMouseEnter={() => setHoveredLayer(i)}
                        onMouseLeave={() => setHoveredLayer(null)}
                    >
                        <span className="layer-index">0{i + 1}</span>
                        <span className="layer-name">{layer.name}</span>
                        <span className="layer-line" />
                    </div>
                ))}
            </div>

            {/* Connector zone — signal pulses travel here */}
            <div className="schematic-connectors">
                <div className="connector-grid">
                    {enginesData.map((engine, ei) => (
                        <div key={engine.name} className="connector-column" style={{ '--engine-color': engineColors[engine.name] }}>
                            <div className={`connector-wire ${hoveredEngine === ei ? 'is-active' : ''}`} />
                            {pulses
                                .filter((p) => p.engine === ei)
                                .map((p) => (
                                    <span
                                        key={p.id}
                                        className="signal-pulse"
                                        style={{ '--engine-color': engineColors[engine.name] }}
                                        onAnimationEnd={() => removePulse(p.id)}
                                    />
                                ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* Domain Engines — vertical columns */}
            <div className="schematic-label">Domain Engines</div>
            <div className="schematic-engines">
                {enginesData.map((engine, i) => (
                    <div
                        key={engine.name}
                        className={`schematic-engine ${hoveredEngine === i ? 'is-lit' : ''}`}
                        style={{
                            '--engine-color': engineColors[engine.name],
                            '--engine-i': i
                        }}
                        onMouseEnter={() => setHoveredEngine(i)}
                        onMouseLeave={() => setHoveredEngine(null)}
                    >
                        <span className="engine-glyph">{engine.name[0]}</span>
                        <span className="engine-label">{engine.name}</span>
                        <span className="engine-sub">{engine.title.split(' ')[0]}</span>
                    </div>
                ))}
            </div>

            {/* Status bar */}
            <div className="schematic-status">
                <span className="status-dot" />
                <span>System active — {enginesData.length} engines on shared framework</span>
            </div>
        </div>
    );
};

const Engines = () => {
    const [openEngine, setOpenEngine] = useState('ATOM');

    const activeEngine = useMemo(() => {
        return enginesData.find((engine) => engine.name === openEngine) || enginesData[0];
    }, [openEngine]);

    return (
        <div className="engines-page">
            <Navbar />

            <header className="engines-hero" id="engines">
                <div className="container engines-hero-content">
                    <div className="eyebrow">NovaLab Engines</div>
                    <h1>Engines are core intelligence systems that perform structured reasoning within a specific domain.</h1>
                    <p className="text-large">
                        They combine knowledge, context, constraints, and logic to produce consistent, explainable outcomes.
                    </p>
                    <HeroSchematic />
                </div>
            </header>

            <section className="section systems-overview">
                <div className="container systems-grid">
                    <div className="systems-text">
                        <div className="eyebrow">Systems-first overview</div>
                        <h2>A shared cognitive framework anchors every engine.</h2>
                        <p>
                            The framework defines how NovaLab holds context, grounds knowledge, reasons with structure,
                            coordinates tasks, and learns from outcomes. Engines are vertical expressions of that shared
                            logic, not independent tools.
                        </p>
                    </div>
                    <div className="systems-diagram" aria-hidden="true">
                        {/* Engine columns — rise from the foundation */}
                        <div className="diagram-engine-row">
                            {enginesData.map((engine) => (
                                <div key={engine.name} className="diagram-engine-col" style={{ '--engine-color': engineColors[engine.name] }}>
                                    <div className="diagram-engine-bar" />
                                    <span className="diagram-engine-name">{engine.name}</span>
                                </div>
                            ))}
                        </div>

                        {/* Connector bridge */}
                        <div className="diagram-bridge">
                            <span className="bridge-label">shared foundation</span>
                        </div>

                        {/* Framework layers — horizontal foundation */}
                        <div className="diagram-foundation">
                            {frameworkLayers.map((layer, i) => (
                                <div key={layer.name} className="diagram-layer" style={{ '--layer-i': i }}>
                                    <span className="diagram-layer-name">{layer.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section framework-section">
                <div className="container">
                    <div className="section-title">
                        <div className="eyebrow">Shared Cognitive Framework</div>
                        <h2>Horizontal layers used by every engine</h2>
                        <p>
                            These layers maintain persistent state, grounded knowledge, structured reasoning,
                            task coordination, and learning. They are not engines themselves.
                        </p>
                    </div>
                    <div className="fw-layers">
                        {frameworkLayers.map((layer, i) => (
                            <div key={layer.name} className="fw-layer" style={{ '--fw-i': i }}>
                                <div className="fw-layer-index">{String(i + 1).padStart(2, '0')}</div>
                                <div className="fw-layer-content">
                                    <h3 className="fw-layer-name">{layer.name}</h3>
                                    <p className="fw-layer-desc">{layer.description}</p>
                                </div>
                                <div className="fw-layer-line" />
                                {i < frameworkLayers.length - 1 && (
                                    <div className="fw-layer-connector">
                                        <span className="fw-connector-dot" />
                                        <span className="fw-connector-stem" />
                                        <span className="fw-connector-dot" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section engines-section">
                <div className="container">
                    <div className="section-title">
                        <div className="eyebrow">Domain Engines</div>
                        <h2>Vertical intelligence systems built on the framework</h2>
                        <p>
                            Engines are composable and govern reasoning within domain constraints. Expand each engine
                            to view its reasoning focus, evaluation logic, and example domains.
                        </p>
                    </div>

                    <div className="engines-layout">
                        <div className="engines-list" role="tablist" aria-label="NovaLab Engines">
                            {enginesData.map((engine) => (
                                <button
                                    key={engine.name}
                                    type="button"
                                    className={`engine-tab ${openEngine === engine.name ? 'is-active' : ''}`}
                                    onClick={() => setOpenEngine(engine.name)}
                                    aria-pressed={openEngine === engine.name}
                                >
                                    <span className="engine-code">{engine.name}</span>
                                    <span className="engine-title">{engine.title}</span>
                                    <span className="engine-definition">{engine.definition}</span>
                                </button>
                            ))}
                        </div>

                        <div className="engine-detail" role="region" aria-live="polite">
                            <div className="engine-detail-header">
                                <span className="engine-badge">{activeEngine.name}</span>
                                <h3>{activeEngine.title}</h3>
                                <p className="engine-detail-definition">{activeEngine.definition}</p>
                            </div>
                            <div className="engine-detail-body">
                                {activeEngine.paragraphs.map((paragraph, index) => (
                                    <p key={`${activeEngine.name}-${index}`}>{paragraph}</p>
                                ))}
                                <div className="engine-detail-domains">
                                    <div className="engine-detail-label">Example domains</div>
                                    <ul>
                                        {activeEngine.domains.map((domain) => (
                                            <li key={domain}>{domain}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <details className="engines-accordion" open>
                        <summary>Expand all engine details</summary>
                        <div className="accordion-grid">
                            {enginesData.map((engine) => (
                                <details key={`${engine.name}-accordion`} className="engine-accordion-item">
                                    <summary>
                                        <span className="engine-code">{engine.name}</span>
                                        <span className="engine-title">{engine.title}</span>
                                    </summary>
                                    <div className="engine-accordion-body">
                                        <p className="engine-definition">{engine.definition}</p>
                                        {engine.paragraphs.map((paragraph, index) => (
                                            <p key={`${engine.name}-accordion-${index}`}>{paragraph}</p>
                                        ))}
                                        <div className="engine-detail-domains">
                                            <div className="engine-detail-label">Example domains</div>
                                            <ul>
                                                {engine.domains.map((domain) => (
                                                    <li key={`${engine.name}-${domain}`}>{domain}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </details>
                            ))}
                        </div>
                    </details>
                </div>
            </section>

            <section className="section composability">
                <div className="container composability-card">
                    <div>
                        <div className="eyebrow">Composability</div>
                        <h2>Engines can be combined without losing boundaries.</h2>
                        <p>
                            When problems span multiple domains, engines coordinate through the shared framework.
                            This preserves context, keeps evaluation logic explicit, and maintains domain integrity.
                        </p>
                    </div>
                    <div className="composability-lines" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </section>

            <section className="section visual-metaphor">
                <div className="container visual-grid">
                    <div>
                        <div className="eyebrow">Visual metaphor</div>
                        <h2>Layered stack</h2>
                        <p>
                            The layered stack communicates a stable shared foundation with specialized vertical
                            engines. The shared layers are primary, and engines rise from the same base, reinforcing
                            that NovaLab is a system, not a collection of tools.
                        </p>
                        <div className="visual-notes">
                            <div>
                                <span className="note-label">Framework representation</span>
                                <span className="note-text">A horizontal stack of five labeled layers spanning the page.</span>
                            </div>
                            <div>
                                <span className="note-label">Engine representation</span>
                                <span className="note-text">Vertical columns aligned to the shared base and tinted by domain.</span>
                            </div>
                            <div>
                                <span className="note-label">Interaction</span>
                                <span className="note-text">Tap or click an engine to expand details in place.</span>
                            </div>
                        </div>
                    </div>
                    <div className="visual-diagram" aria-hidden="true">
                        <div className="visual-stack">
                            {frameworkLayers.map((layer) => (
                                <div key={`visual-${layer.name}`} className="visual-layer">
                                    {layer.name}
                                </div>
                            ))}
                        </div>
                        <div className="visual-columns">
                            {enginesData.map((engine) => (
                                <div key={`visual-${engine.name}`} className="visual-column">
                                    {engine.name}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section closing">
                <div className="container closing-content">
                    <h2>NovaLab is a coherent system with accountable reasoning.</h2>
                    <p>
                        The shared cognitive framework keeps context and evaluation consistent across domains.
                        Engines stay distinct so reasoning remains bounded, traceable, and composable.
                    </p>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Engines;
