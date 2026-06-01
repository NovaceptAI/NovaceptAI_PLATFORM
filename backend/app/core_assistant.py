import random
import re
from collections import deque
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Tuple

TOKEN_PATTERN = re.compile(r"[a-z0-9]+")
HEADING_PATTERN = re.compile(r"^(#{1,3})\s+(.+)$", re.MULTILINE)
STOPWORDS = {
    "a", "an", "and", "are", "as", "at", "be", "can", "do", "for", "from",
    "how", "i", "in", "is", "it", "me", "of", "on", "or", "the", "this",
    "to", "tell", "what", "who", "why", "with", "you",
}


@dataclass
class KnowledgeDoc:
    doc_id: str
    title: str
    source: str
    text: str
    tags: List[str]
    weight: float = 1.0


DOMAIN_KEYWORDS = {
    "novacept",
    "novaceptai",
    "novacept-ai",
    "novalab",
    "engine",
    "engines",
    "stack",
    "atom",
    "aurum",
    "vita",
    "nutra",
    "motus",
    "logos",
    "nexus",
    "platform",
    "services",
    "tools",
    "architecture",
    "orchestration",
    "context",
    "reasoning",
    "knowledge",
    "learning",
    "health",
    "finance",
    "policy",
    "faq",
}

GREETING_WORDS = {"hi", "hello", "hey", "yo"}

STYLE_VARIANTS = {
    "explain": [
        "Here is the precise Novacept framing:",
        "From a system perspective, this is how Novacept defines it:",
        "Inside the Novacept architecture, the answer is:",
    ],
    "compare": [
        "Comparison view:",
        "Side-by-side inside Novacept:",
        "Distinction in Novacept terms:",
    ],
    "how": [
        "Operational sequence:",
        "Execution path in Novacept:",
        "Process flow:",
    ],
    "default": [
        "Focused Novacept brief:",
        "Core briefing:",
        "System answer:",
    ],
}

FILE_WEIGHTS = {
    "master-spec.md": 1.45,
    "tech-facts.md": 1.25,
    "policy.md": 1.2,
    "faq.md": 1.1,
    "page-source-of-truth.md": 1.0,
}

SESSION_STATE: Dict[str, Dict[str, object]] = {}
_KNOWLEDGE_CACHE: Dict[str, object] = {
    "fingerprint": None,
    "docs": [],
}


def _tokenize(text: str) -> List[str]:
    raw_tokens = [token for token in TOKEN_PATTERN.findall(text.lower()) if token not in STOPWORDS]
    expanded_tokens: List[str] = []

    for token in raw_tokens:
        expanded_tokens.append(token)

        # Normalize brand aliases so "novaceptai" and "novacept-ai" are understood.
        if token == "novaceptai":
            expanded_tokens.extend(["novacept", "ai"])
        if token == "novacept":
            expanded_tokens.append("novaceptai")

    return expanded_tokens


def _infer_intent(query: str) -> str:
    q = query.lower()
    if any(word in q for word in ["difference", "compare", "vs", "versus"]):
        return "compare"
    if any(word in q for word in ["how", "flow", "pipeline", "process", "works"]):
        return "how"
    if any(word in q for word in ["what", "explain", "define", "meaning"]):
        return "explain"
    return "default"


def _is_definition_query(query: str) -> bool:
    q = query.lower()
    return (
        "what is novacept" in q
        or "what is novaceptai" in q
        or "what is novacept ai" in q
        or "define novacept" in q
        or "define novaceptai" in q
        or "about novacept" in q
    )


def _is_qa_section(doc: KnowledgeDoc) -> bool:
    title = doc.title.lower()
    text = doc.text.strip().lower()
    return "expected user questions" in title or title.startswith("faq") or text.startswith("q:")


def _is_domain_query(query: str) -> bool:
    tokens = set(_tokenize(query))
    if not tokens:
        return False
    if tokens.issubset(GREETING_WORDS):
        return True
    return len(tokens.intersection(DOMAIN_KEYWORDS)) > 0


def _is_greeting_only(query: str) -> bool:
    tokens = set(_tokenize(query))
    return bool(tokens) and tokens.issubset(GREETING_WORDS)


def _get_knowledge_dir() -> Path:
    return Path(__file__).resolve().parents[2] / "docs" / "knowledge"


def _extract_sections(markdown: str) -> List[Tuple[str, str]]:
    matches = list(HEADING_PATTERN.finditer(markdown))
    if not matches:
        cleaned = markdown.strip()
        return [("Document", cleaned)] if cleaned else []

    sections: List[Tuple[str, str]] = []
    for idx, match in enumerate(matches):
        heading = match.group(2).strip()
        start = match.end()
        end = matches[idx + 1].start() if idx + 1 < len(matches) else len(markdown)
        body = markdown[start:end].strip()
        if body:
            sections.append((heading, body))

    return sections


def _build_tags(filename: str, heading: str, text: str) -> List[str]:
    base_tokens = set(_tokenize(f"{filename} {heading}"))
    content_tokens = set(_tokenize(text))
    prioritized = [
        "novacept", "novalab", "engine", "engines", "atom", "aurum", "vita", "nutra",
        "motus", "logos", "nexus", "stack", "layer", "policy", "faq", "services",
    ]

    tags = [token for token in prioritized if token in content_tokens or token in base_tokens]
    if not tags:
        tags = list(base_tokens)[:6]
    return tags[:12]


def _knowledge_fingerprint(files: List[Path]) -> Tuple[Tuple[str, int], ...]:
    return tuple((file.name, int(file.stat().st_mtime_ns)) for file in sorted(files))


def _load_knowledge_docs() -> List[KnowledgeDoc]:
    knowledge_dir = _get_knowledge_dir()
    files = sorted(knowledge_dir.glob("*.md")) if knowledge_dir.exists() else []

    fingerprint = _knowledge_fingerprint(files)
    if _KNOWLEDGE_CACHE["fingerprint"] == fingerprint:
        return _KNOWLEDGE_CACHE["docs"]  # type: ignore[return-value]

    docs: List[KnowledgeDoc] = []
    for file in files:
        text = file.read_text(encoding="utf-8", errors="ignore")
        sections = _extract_sections(text)
        file_weight = FILE_WEIGHTS.get(file.name, 1.0)

        # Whole-doc context entry
        docs.append(
            KnowledgeDoc(
                doc_id=f"{file.stem}-full",
                title=f"{file.stem.replace('-', ' ').title()} (Full)",
                source=str(file.relative_to(Path(__file__).resolve().parents[2])),
                text=text.strip(),
                tags=_build_tags(file.name, "full", text),
                weight=file_weight,
            )
        )

        for idx, (heading, section_text) in enumerate(sections, start=1):
            doc_id = f"{file.stem}-sec-{idx}"
            docs.append(
                KnowledgeDoc(
                    doc_id=doc_id,
                    title=heading,
                    source=str(file.relative_to(Path(__file__).resolve().parents[2])),
                    text=section_text,
                    tags=_build_tags(file.name, heading, section_text),
                    weight=file_weight,
                )
            )

    # Fallback if docs are missing
    if not docs:
        docs = [
            KnowledgeDoc(
                doc_id="fallback-novacept",
                title="Novacept Overview",
                source="internal-fallback",
                text="Novacept AI builds modular intelligence systems using NovaLab and domain engines.",
                tags=["novacept", "novalab", "engines"],
                weight=1.0,
            )
        ]

    _KNOWLEDGE_CACHE["fingerprint"] = fingerprint
    _KNOWLEDGE_CACHE["docs"] = docs
    return docs


def _score_doc(query_tokens: List[str], doc: KnowledgeDoc) -> float:
    doc_tokens = _tokenize(doc.text)
    if not doc_tokens:
        return 0.0

    doc_set = set(doc_tokens)
    overlap = sum(1.0 for token in query_tokens if token in doc_set)
    tag_bonus = sum(0.35 for tag in doc.tags if tag in query_tokens)

    engine_tokens = {"atom", "aurum", "vita", "nutra", "motus", "logos", "nexus"}
    exact_engine_bonus = 0.8 if engine_tokens.intersection(query_tokens) and engine_tokens.intersection(doc.tags) else 0.0

    length_penalty = 0.25 + (len(doc_tokens) / 260.0)
    score = ((overlap / length_penalty) + tag_bonus + exact_engine_bonus) * doc.weight

    title_lower = doc.title.lower()
    text_lower = doc.text.lower()
    query_text = " ".join(query_tokens)

    if "novacept" in query_tokens and "company definition" in title_lower:
        score += 2.0
    if "novacept" in query_tokens and "master specification" in title_lower:
        score += 1.2
    if "novalab" in query_tokens and "novalab definition" in title_lower:
        score += 1.4

    if _is_definition_query(query_text):
        if _is_qa_section(doc):
            score -= 1.6
        if "company definition" in title_lower:
            score += 1.5
        if "intelligence systems company" in text_lower:
            score += 1.0

    return score


def _retrieve(query: str, limit: int = 3) -> List[Tuple[KnowledgeDoc, float]]:
    query_tokens = _tokenize(query)
    docs = _load_knowledge_docs()
    scored = [(doc, _score_doc(query_tokens, doc)) for doc in docs]
    scored.sort(key=lambda item: item[1], reverse=True)
    return [item for item in scored if item[1] > 0][:limit]


def _compact_text(text: str, max_sentences: int = 2) -> str:
    cleaned = " ".join(text.split())
    if not cleaned:
        return ""
    parts = re.split(r"(?<=[.!?])\s+", cleaned)
    clipped = " ".join(parts[:max_sentences]).strip()
    return clipped or cleaned[:280]


def _pick_primary_summary(docs: List[KnowledgeDoc], query: str) -> str:
    if not docs:
        return ""

    selected = docs[0]
    if _is_definition_query(query):
        for candidate in docs:
            if "company definition" in candidate.title.lower():
                selected = candidate
                break
        else:
            for candidate in docs:
                if not _is_qa_section(candidate):
                    selected = candidate
                    break

    return f"{selected.title}: {_compact_text(selected.text)}"


def _session_data(session_id: str) -> Dict[str, object]:
    if session_id not in SESSION_STATE:
        SESSION_STATE[session_id] = {
            "turn": 0,
            "recent_openers": deque(maxlen=4),
        }
    return SESSION_STATE[session_id]


def _pick_opener(intent: str, session: Dict[str, object]) -> str:
    variants = STYLE_VARIANTS.get(intent, STYLE_VARIANTS["default"])
    used = session["recent_openers"]

    for candidate in variants:
        if candidate not in used:
            used.append(candidate)
            return candidate

    choice = random.choice(variants)
    used.append(choice)
    return choice


def _out_of_scope_response(query: str) -> Dict[str, object]:
    return {
        "status": "out_of_scope",
        "intent": "default",
        "title": "Novacept Scope Boundary",
        "query": query,
        "answer": "I can only answer questions about Novacept AI, NovaLab, its engines, architecture, tools, services, or platform stack.",
        "why": [
            "This assistant is domain-locked to Novacept knowledge.",
            "It does not provide general-purpose answers outside Novacept topics.",
        ],
        "stack_map": [
            "Try asking about NovaLab layers.",
            "Try asking how NEXUS coordinates engines.",
            "Try asking for the current Novacept tech stack.",
        ],
        "related_engines": [],
        "followups": [
            "Explain NovaLab in one clear model",
            "Compare NEXUS and LOGOS",
            "How do the five shared layers work together?",
        ],
        "citations": [],
    }


def _extract_related_engines(docs: List[KnowledgeDoc]) -> List[str]:
    engine_order = ["ATOM", "AURUM", "VITA", "NUTRA", "MOTUS", "LOGOS", "NEXUS"]
    found = []
    joined = " ".join(doc.text for doc in docs).lower() + " " + " ".join(" ".join(doc.tags) for doc in docs)
    for name in engine_order:
        if name.lower() in joined:
            found.append(name)
    return found


def _make_followups(intent: str, related_engines: List[str]) -> List[str]:
    base = {
        "explain": [
            "Map this to the five shared layers",
            "Give one concrete workflow example",
            "Show where governance applies",
        ],
        "compare": [
            "When should I choose each engine?",
            "What constraints are unique here?",
            "How do these engines coordinate through NEXUS?",
        ],
        "how": [
            "What fails if orchestration is weak?",
            "How does learning update outcomes?",
            "Which layer is most critical for safety?",
        ],
        "default": [
            "Explain NovaLab like a system diagram",
            "How does Novacept define engine boundaries?",
            "Which stack layer should I examine first?",
        ],
    }
    followups = list(base.get(intent, base["default"]))
    if related_engines:
        followups.insert(0, f"Compare {related_engines[0]} with NEXUS")
    return followups[:4]


def _stack_map_lines() -> List[str]:
    lines = []
    hits = _retrieve("context knowledge reasoning orchestration learning", limit=5)
    for doc, _ in hits:
        text = doc.text.strip().splitlines()[0] if doc.text.strip() else ""
        if text:
            lines.append(text)
    if lines:
        return lines[:5]

    return [
        "Context: persistent task state and scoped memory.",
        "Knowledge: grounded references and evidence boundaries.",
        "Reasoning: structured inference under explicit constraints.",
        "Orchestration: cross-engine routing and coordination.",
        "Learning: feedback-driven calibration over time.",
    ]


def generate_briefing(query: str, session_id: str) -> Dict[str, object]:
    cleaned_query = (query or "").strip()
    if not cleaned_query:
        return {
            "status": "needs_query",
            "intent": "default",
            "title": "Ask About Novacept",
            "query": "",
            "answer": "Ask any Novacept-specific question about NovaLab, engines, stack, services, or architecture.",
            "why": [],
            "stack_map": [],
            "related_engines": [],
            "followups": [
                "Explain NovaLab in one clear model",
                "What are the seven engines and their roles?",
                "How does Novacept define its stack?",
            ],
            "citations": [],
        }

    if _is_greeting_only(cleaned_query):
        return {
            "status": "ok",
            "intent": "default",
            "title": "Core Briefing",
            "query": cleaned_query,
            "answer": "Hi - ask me anything about Novacept AI, NovaLab, engines, architecture, or platform status.",
            "why": [
                "I can answer only Novacept-specific questions.",
            ],
            "stack_map": [],
            "related_engines": [],
            "followups": [
                "What is Novacept AI?",
                "Explain NovaLab in one clear model",
                "What are the seven engines and their roles?",
                "Is NovaLab live yet?",
            ],
            "citations": [],
        }

    if not _is_domain_query(cleaned_query):
        return _out_of_scope_response(cleaned_query)

    session = _session_data(session_id)
    session["turn"] = int(session["turn"]) + 1

    intent = _infer_intent(cleaned_query)
    hits = _retrieve(cleaned_query)
    if not hits:
        return _out_of_scope_response(cleaned_query)

    docs = [doc for doc, _ in hits]
    if _is_definition_query(cleaned_query):
        filtered_docs = [doc for doc in docs if not _is_qa_section(doc)]
        if filtered_docs:
            docs = filtered_docs
    opener = _pick_opener(intent, session)
    related_engines = _extract_related_engines(docs)

    summary_lines = [f"{doc.title}: {_compact_text(doc.text)}" for doc in docs]
    primary = _pick_primary_summary(docs, cleaned_query)

    why_points = [f"Grounded in {doc.title.lower()} from {doc.source}." for doc in docs[:2]]

    citations = [
        {
            "id": doc.doc_id,
            "title": doc.title,
            "source": doc.source,
        }
        for doc in docs
    ]

    return {
        "status": "ok",
        "intent": intent,
        "title": "Core Briefing",
        "query": cleaned_query,
        "answer": f"{opener} {primary}",
        "why": why_points,
        "stack_map": _stack_map_lines(),
        "related_engines": related_engines,
        "followups": _make_followups(intent, related_engines),
        "citations": citations,
        "context_snippets": summary_lines,
    }
