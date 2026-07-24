// ============================================================
//  CAREER OS — CURRICULUM DATA (single source of truth)
//  Derived from Alaap Dhall's GenAI roadmap + the detailed
//  P1–P6 / A1–A5 topic breakdown. DSA woven into every phase.
//  26 weeks · 7 phases.
// ============================================================

// Helper: build a week of tasks. Each task: {id, label, xp, boss}
function bW(wk, theme, ...tasks) {
  return {
    theme,
    tasks: tasks.map((t, i) => ({ id: `${wk}-${i}`, label: t[0], xp: t[1], boss: !!t[2] }))
  };
}

// ---- 26-WEEK CURRICULUM ----
export const CUR = {
  // ========== PHASE 1 — FOUNDATIONS (3 wks) ==========
  '1-1': bW('1-1', 'Python Core Syntax',
    ['Variables + data types (str, int, float, bool, None) + type conversion', 15],
    ['String methods: f-strings, split, strip, join, format — 15 examples (prompt-eng critical)', 20],
    ['Lists, tuples, sets, dicts: operations, slicing, unpacking', 20],
    ['List + dict comprehensions (used in every LangChain example)', 20],
    ['Control flow + functions: *args, **kwargs, defaults, lambda', 20],
    ['Exception handling: try/except/finally/raise (critical for agents)', 15],
    ['File I/O + pathlib, modules, venv, python-dotenv for API keys', 20],
    ['DSA: Arrays + Hashmaps — 12 problems, rebuilt from scratch', 30],
    ['BOSS: CLI data processor — reads JSON, transforms, writes clean output', 90, 1]),

  '1-2': bW('1-2', 'OOP + Pydantic',
    ['Classes: __init__, self, instance vs class attributes, methods', 25],
    ['Inheritance: super(), overriding, isinstance(); @classmethod, @staticmethod', 25],
    ['Dunder methods: __str__, __repr__, __len__, __eq__ (you read these in LangChain)', 20],
    ['Dataclasses (@dataclass) + type hints: list[str], Optional, Union', 25],
    ['Pydantic v2: BaseModel, Field, validators, model_dump() — FastAPI + LangChain core', 35],
    ['DSA: Two Pointers + Sliding Window — 12 problems', 30],
    ['BOSS: File-based task manager CLI built with OOP + Pydantic validation', 90, 1]),

  '1-3': bW('1-3', 'Data Stack — NumPy, Pandas, Matplotlib',
    ['NumPy: ndarray creation, indexing, slicing, broadcasting', 25],
    ['NumPy: vectorized ops, np.dot(), np.linalg.norm() — implement cosine similarity', 30],
    ['Pandas: read_csv, loc/iloc, filtering, query()', 25],
    ['Pandas: groupby, merge, concat, value_counts, apply(lambda)', 25],
    ['Matplotlib minimal: plot, bar, scatter, hist — enough to visualize eval results', 15],
    ['DSA: Stacks + Queues — 12 problems', 30],
    ['BOSS: Full EDA on a real Kaggle dataset — 5 insights, 5 charts, markdown report', 100, 1]),

  // ========== PHASE 2 — NEURAL ROOTS (4 wks) ==========
  '2-1': bW('2-1', 'Neural Networks From Scratch',
    ['Implement a neural net in raw NumPy: forward pass + backprop', 35],
    ['Notes: weights, biases, activations (ReLU/Sigmoid/GELU), loss, gradient descent', 20],
    ['Epochs vs batches, Adam optimizer intuition', 15],
    ['DSA: Binary Search + Sorting — 12 problems', 30],
    ['BOSS: Train your from-scratch net on a toy dataset, plot the loss curve', 90, 1]),

  '2-2': bW('2-2', 'PyTorch Fundamentals',
    ['PyTorch: tensors, autograd, nn.Module — rebuild last week’s net', 30],
    ['Proper train/val split + a real training loop with checkpointing', 35],
    ['DSA: Trees — BFS + DFS traversal — 12 problems', 30],
    ['BOSS: PyTorch feedforward net on a real dataset + training curve plot', 90, 1]),

  '2-3': bW('2-3', 'Computer Vision + Encoders',
    ['Build + train a CNN image classifier in PyTorch', 35],
    ['Extract + visualize embeddings; understand encoder → embedding concept', 25],
    ['VLMs conceptually: how image encoders map into text space', 15],
    ['DSA: Trees + recursion deep dive — 12 problems', 30],
    ['BOSS: CNN classifier wrapped in an inference script', 90, 1]),

  '2-4': bW('2-4', 'NLP Before Transformers + ML Literacy',
    ['Tokenization, TF-IDF, word embeddings (Word2Vec/GloVe) — implement each', 30],
    ['RNN/LSTM: build a basic sequence model, see long-range context break', 25],
    ['Scikit-learn literacy: fit/predict/score, train_test_split, metrics (P/R/F1)', 25],
    ['DSA: Dynamic Programming I — 12 problems', 30],
    ['BOSS: TF-IDF document search mini-project (foreshadows RAG)', 90, 1]),

  // ========== PHASE 3 — THE ATTENTION ERA (3 wks) ==========
  '3-1': bW('3-1', 'Self-Attention',
    ['Implement scaled dot-product self-attention from scratch in PyTorch', 40],
    ['Extend to multi-head attention', 35],
    ['DSA: Dynamic Programming II — 12 problems', 30],
    ['BOSS: Visualize attention weights on a sample sentence', 90, 1]),

  '3-2': bW('3-2', 'The Full Transformer',
    ['Positional encoding, layer norm, feedforward blocks — minimal transformer block', 40],
    ['BERT (encoder) vs GPT (decoder): embeddings vs generation — write the comparison', 20],
    ['DSA: Graphs I — BFS/DFS on graphs — 12 problems', 30],
    ['BOSS: Train a tiny GPT on a small corpus, generate sample text', 120, 1]),

  '3-3': bW('3-3', 'Fine-Tuning',
    ['Tokens, context window, temperature, top-p — cheat sheet with worked examples', 20],
    ['LoRA / QLoRA: fine-tune a small open model (<3B) on a narrow task', 45],
    ['DSA: Graphs II — Union-Find + shortest paths — 12 problems', 30],
    ['BOSS: Document before/after results of your LoRA fine-tune', 90, 1]),

  // ========== PHASE 4 — SPEAKING TO MODELS (2 wks) ==========
  '4-1': bW('4-1', 'LLM APIs + Async + FastAPI',
    ['OpenAI SDK: chat.completions.create, streaming, tiktoken token counting', 30],
    ['Anthropic SDK: messages.create, streaming, tool-use basics — compare shapes', 30],
    ['Function calling: define tools, parse tool_calls, return tool messages', 30],
    ['FastAPI: routes, Pydantic models, StreamingResponse, CORS; async + asyncio.gather()', 35],
    ['DSA: Linked Lists — 12 problems', 30],
    ['BOSS: FastAPI service calling both LLM APIs, streaming, retry + cost tracking', 110, 1]),

  '4-2': bW('4-2', 'Prompt Engineering',
    ['Zero-shot, few-shot, Chain-of-Thought — build a test suite comparing them', 35],
    ['Structured output / JSON mode with Pydantic; system prompt design', 30],
    ['Prompt chaining, self-consistency, ReAct prompting (Thought→Action→Observation)', 30],
    ['DSA: Heaps + Priority Queues — 12 problems', 30],
    ['BOSS: Structured JSON extractor from messy text + before/after accuracy numbers', 90, 1]),

  // ========== PHASE 5 — MEMORY & RETRIEVAL (4 wks) ==========
  '5-1': bW('5-1', 'Basic RAG',
    ['Core loop: load PDF → chunk → embed → store in ChromaDB → retrieve top-k → answer', 40],
    ['pypdf + RecursiveCharacterTextSplitter; always store source/page/chunk metadata', 30],
    ['DSA: Backtracking — 12 problems', 30],
    ['BOSS: Working basic RAG app answering questions over real documents', 100, 1]),

  '5-2': bW('5-2', 'Advanced RAG',
    ['Chunking strategies: fixed, recursive, sentence-aware — test all three', 30],
    ['Hybrid search (dense + BM25) + reranking (Cohere / cross-encoder)', 40],
    ['Query rewriting with an LLM before retrieval', 25],
    ['DSA: Greedy + Sliding Window II — 12 problems', 30],
    ['BOSS: Advanced RAG pipeline with a measured, documented retrieval improvement', 100, 1]),

  '5-3': bW('5-3', 'Agentic RAG + Vector DBs',
    ['Agentic RAG: agent decides what/when to retrieve + sufficiency check (multi-hop)', 40],
    ['Vector DBs: ChromaDB vs Pinecone vs Qdrant vs pgvector — when to use each', 25],
    ['DSA: Tries + string problems — 12 problems', 30],
    ['BOSS: Agentic RAG that self-corrects when initial retrieval is insufficient', 100, 1]),

  '5-4': bW('5-4', 'RAG Evaluation + Ship Project 2',
    ['RAGAS: context_recall, context_precision, faithfulness, answer_relevance', 40],
    ['Run before/after evals across every RAG variant; document results', 30],
    ['DSA: Union-Find + advanced graphs — 12 problems', 30],
    ['BOSS: Ship Project 2 — full RAG system + eval harness, deployed, on GitHub', 130, 1]),

  // ========== PHASE 6 — AGENTIC SYSTEMS (6 wks) ==========
  '6-1': bW('6-1', 'Agent Fundamentals (ReAct)',
    ['ReAct loop from scratch: Thought → Action → Observation → repeat', 40],
    ['Tool use: define tools as functions w/ docstrings, parse + execute tool_calls', 30],
    ['DSA: DP on Trees / advanced DP — 12 problems', 30],
    ['BOSS: Agent that researches a topic using 2 real tools (search + code)', 100, 1]),

  '6-2': bW('6-2', 'LangGraph',
    ['StateGraph: nodes as functions, TypedDict state, add_node/add_edge', 35],
    ['Conditional routing (should_continue), MemorySaver checkpointing', 30],
    ['prebuilt.create_react_agent() — quickest working ReAct agent', 15],
    ['DSA: Bit manipulation — 10 problems', 25],
    ['BOSS: LangGraph agent with proper state management + cycle handling', 90, 1]),

  '6-3': bW('6-3', 'Multi-Agent Systems',
    ['Design on paper: orchestrator + specialist pattern', 20],
    ['Build 2–3 specialist agents with orchestrator routing', 40],
    ['CrewAI: Agent (role/goal/backstory/tools), Task, Crew, hierarchical process', 30],
    ['Human-in-the-loop: interrupt_before, get_state, update_state', 20],
    ['BOSS: Working multi-agent system, orchestrator routing to 2+ specialists', 110, 1]),

  '6-4': bW('6-4', 'MCP + Guardrails',
    ['MCP: build a simple server with @mcp.tool(), connect Claude Desktop, test', 35],
    ['Guardrails: input validation, tool sandboxing, cost caps, audit logs', 35],
    ['DSA: Mock interview 1 — full timed session', 30],
    ['BOSS: Multi-agent system with MCP integration + basic guardrails', 100, 1]),

  '6-5': bW('6-5', 'Capstone — Build',
    ['Pick a domain, design the full agent graph, Pydantic schema per agent', 35],
    ['Build all agents; wire sequentially, then parallelize with asyncio', 45],
    ['DSA: Mock interview 2 + weak-pattern review', 30],
    ['BOSS: Capstone core pipeline working end to end', 120, 1]),

  '6-6': bW('6-6', 'Capstone — Ship + LLMOps',
    ['FastAPI streaming endpoint; Docker (FastAPI + ChromaDB) via docker-compose', 30],
    ['LangSmith tracing; cost-per-request calc; retries + exponential backoff (tenacity)', 30],
    ['Evaluation: RAGAS + LLM-as-judge on final output; README w/ architecture + failure modes', 30],
    ['BOSS: Capstone shipped — deployed, documented, portfolio-ready', 150, 1]),

  // ========== PHASE 7 — THE SWITCH (4 wks) ==========
  '7-1': bW('7-1', 'Portfolio + System Design',
    ['Rebuild resume around 3 shipped projects (reframe ops/low-code as AI-automation work)', 40],
    ['ML system design: practice designing a RAG system + a multi-agent pipeline', 30],
    ['GitHub polish: pin 3 repos, tighten every README, add architecture diagrams', 20],
    ['DSA: mixed timed set — 15 problems', 35],
    ['BOSS: Resume + GitHub finalized and ready to send', 90, 1]),

  '7-2': bW('7-2', 'Applications + Mocks',
    ['Apply to target list — referrals first — 15+ applications sent', 40],
    ['Mock interview: DSA, timed', 20],
    ['Mock interview: ML system design', 25],
    ['Mock interview: behavioral (5 STAR stories from your ops experience)', 20],
    ['BOSS: 15+ applications sent + 3 mocks completed this week', 100, 1]),

  '7-3': bW('7-3', 'Interview Execution',
    ['Run interview loops; log every question asked', 30],
    ['Iterate on weak areas from feedback', 30],
    ['DSA: weak-pattern focus — 12 problems', 30],
    ['BOSS: At least one final / onsite round reached', 120, 1]),

  '7-4': bW('7-4', 'Close + Decide',
    ['Evaluate offers vs your 6 criteria: culture, promotions, managers, WLB, learning, HR', 30],
    ['Negotiate — know your numbers before the call', 30],
    ['DSA: light maintenance — 8 problems', 20],
    ['BOSS: Offer signed. Switch complete.', 200, 1]),
};

// ---- PHASE METADATA ----
export const PMETA = [
  { n: 1, name: 'Foundations',          weeks: 3, c: '#fbbf24', bg: 'rgba(251,191,36,.10)' },
  { n: 2, name: 'Neural Roots',         weeks: 4, c: '#34d399', bg: 'rgba(52,211,153,.10)' },
  { n: 3, name: 'The Attention Era',    weeks: 3, c: '#8b7cf6', bg: 'rgba(139,124,246,.10)' },
  { n: 4, name: 'Speaking to Models',   weeks: 2, c: '#60a5fa', bg: 'rgba(96,165,250,.10)' },
  { n: 5, name: 'Memory & Retrieval',   weeks: 4, c: '#f87171', bg: 'rgba(248,113,113,.10)' },
  { n: 6, name: 'Agentic Systems',      weeks: 6, c: '#86efac', bg: 'rgba(134,239,172,.10)' },
  { n: 7, name: 'The Switch',           weeks: 4, c: '#fbbf24', bg: 'rgba(251,191,36,.10)' },
];
export const TOTAL_WEEKS = PMETA.reduce((a, b) => a + b.weeks, 0);

// ---- GAMIFICATION ----
export const QUICK = [
  { id: 'lesson',  l: 'Completed a lesson',    xp: 25,  ic: 'book',     c: '#34d399' },
  { id: 'feature', l: 'Built a feature',       xp: 35,  ic: 'code',     c: '#60a5fa' },
  { id: 'deploy',  l: 'Deployed live',         xp: 60,  ic: 'rocket',   c: '#fbbf24' },
  { id: 'post',    l: 'Posted about progress', xp: 10,  ic: 'share',    c: '#7a82a0' },
  { id: 'project', l: 'Shipped a project',     xp: 150, ic: 'package',  c: '#86efac' },
  { id: 'reflect', l: 'Wrote a reflection',    xp: 5,   ic: 'edit',     c: '#7a82a0' },
];

export const LEVELS = [
  { n: 1, name: 'Rookie',       min: 0,    max: 400 },
  { n: 2, name: 'Apprentice',   min: 400,  max: 1000 },
  { n: 3, name: 'Builder',      min: 1000, max: 2200 },
  { n: 4, name: 'Engineer',     min: 2200, max: 3800 },
  { n: 5, name: 'Architect',    min: 3800, max: 5600 },
  { n: 6, name: 'GenAI Master', min: 5600, max: 7700 },
];

export const QUOTES = [
  'Rusty DSA is not a life sentence. It is rep count.',
  'Every project here is built to answer a real interview question.',
  'You are not learning AI. You are building proof you can ship it.',
  'Six months from today this resume reads completely differently.',
  'The gap between support work and GenAI engineer is these 26 weeks.',
  'Consistency beats intensity. Show up, log it, move on.',
  'The target list is real. Build toward it one week at a time.',
  'Nobody hires potential. They hire what you shipped.',
  'Behind schedule is a data point, not a verdict. Adjust and continue.',
  'The plan survives a bad week. Do not let a bad week end the plan.',
];
