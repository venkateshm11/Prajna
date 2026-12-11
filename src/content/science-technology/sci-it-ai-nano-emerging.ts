import type { StudyTopic } from '../../types/content';

export const sciItAiNanoEmerging: StudyTopic = {
  id: 'sci-it-ai-nano-emerging',
  subjectId: 'science-technology',
  unitId: 'sci-u2',
  unitTitle: 'Frontier Technologies',
  chapterId: 'sci-c6',
  chapterTitle: 'IT, Artificial Intelligence, Quantum & Nanotechnology',
  title: 'IT, Artificial Intelligence, Quantum Computing, 5G/6G, Semiconductors & Nanotechnology',
  description:
    'Exhaustive study of AI/ML/LLM architectures & IndiaAI Mission, Quantum Computing (superposition, entanglement, QKD) & National Quantum Mission, 5G/6G & Web3/Blockchain, India Semiconductor Mission, Digital Public Infrastructure (DPI), Nanotechnology & nanomaterials, and algorithmic/cybersecurity governance.',
  syllabusMapping: ['upsc-gs3-sci-biotech'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III', 'RBI Grade B Phase I'],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'internal-security',
      rationale:
        'Deepfakes, ransomware, quantum decryption threats ("harvest now, decrypt later"), and Critical Information Infrastructure protection (NCIIPC/CERT-In) link frontier IT to national security.',
    },
    {
      subjectId: 'governance',
      rationale:
        'India Stack DPI (Aadhaar, UPI, DigiLocker, ONDC, Bhashini) and the Digital Personal Data Protection (DPDP) Act 2023 reshape public service delivery and digital rights.',
    },
    {
      subjectId: 'banking-awareness',
      rationale:
        'UPI, CBDC (e-Rupee), AI credit underwriting, and blockchain smart contracts directly transform digital banking and RBI regulatory sandboxes.',
    },
  ],
  importantFacts: [
    'Classical bits hold strictly 0 or 1, whereas Quantum Bits (Qubits) exploit Superposition (linear combination α|0⟩ + β|1⟩ until measured), Entanglement (non-local state correlation), and Quantum Interference to achieve exponential speedups on factorization (Shor’s algorithm) and molecular simulation.',
    'India’s National Quantum Mission (NQM, 2023–2031, ₹6,003.65 crore, anchored by DST) targets 50–1,000 physical qubit intermediate-scale quantum computers across four Thematic Hubs: Quantum Computing (IISc Bengaluru), Quantum Communication (IIT Madras/C-DOT), Quantum Sensing & Metrology (IIT Bombay), and Quantum Materials & Devices (IIT Delhi).',
    'Quantum Key Distribution (QKD) guarantees physics-based eavesdropping detection because measuring an unknown quantum state irreversibly disturbs it (No-Cloning Theorem), unlike Post-Quantum Cryptography (PQC) which uses classical lattice-based math resistant to quantum algorithms.',
    'Approved in 2024 (₹10,371.92 crore, MeitY), the IndiaAI Mission funds a 10,000+ GPU sovereign compute infrastructure, IndiaAI Datasets Platform (AIKosh), foundation models for Indian languages (complementing BHASHINI), and an AI Safety Institute.',
    '5G (IMT-2020) uses millimetre-wave, mid-band (3.3–3.67 GHz), and sub-GHz spectra with Massive MIMO, Network Slicing, and Edge Computing to deliver up to 10–20 Gbps peak speeds and <1 ms ultra-reliable low-latency communication (URLLC).',
    'Nanotechnology manipulates matter at the 1–100 nanometre (10⁻⁹ m) scale, where high surface-area-to-volume ratios and quantum confinement trigger novel optical, catalytic, and electrical properties (e.g., gold nanoparticles appearing red/purple, Quantum Dots—2023 Chemistry Nobel).',
    'The India Semiconductor Mission (ISM, ₹76,000 crore) incentivizes silicon fabs (e.g., Tata–PSMC Dholera fab), ATMP/OSAT assembly-testing plants (Micron Sanand, Tata Morigaon), and Chips-to-Startup (C2S) design.',
  ],
  sections: [
    {
      id: 'it-ai-llm',
      heading: '1. Artificial Intelligence, Machine Learning, Generative AI & IndiaAI Mission',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'it-p1',
          text: 'Artificial Intelligence (AI) encompasses computational systems performing tasks associated with human cognition. Machine Learning (ML) learns statistical patterns from data without explicit rule programming across three paradigms: Supervised Learning (labelled inputs → outputs, e.g., disease diagnosis), Unsupervised Learning (unlabelled clustering/anomaly detection), and Reinforcement Learning (reward-maximizing sequential decisions, e.g., robotics/AlphaGo). Deep Learning stacks multi-layered Artificial Neural Networks (CNNs for vision, Transformers for sequence modelling).',
          keyPoint: true,
        },
        {
          id: 'it-p2',
          text: 'Generative AI and Large Language Models (LLMs) rely on the Transformer Self-Attention mechanism (2017) to predict context-aware tokens across text, code, images (Diffusion models), and protein folding (AlphaFold—2024 Chemistry Nobel). To build sovereign capacity, India launched the IndiaAI Mission (2024, MeitY) focusing on subsidized shared GPU compute, indigenous multimodal foundation models, AIKosh non-personal datasets, and Bhashini (real-time translation across 22 Eighth Schedule languages).',
        },
      ],
      callout: {
        title: 'AI Risks: Hallucinations, Algorithmic Bias & Deepfakes',
        body: 'LLMs predict probable token sequences rather than verifying ground truth, leading to confident "hallucinations". Biased training data perpetuates caste/gender/credit discrimination, while synthetic deepfakes threaten electoral integrity and financial KYC—requiring watermarking, provenance metadata (C2PA), and ethical guardrails under the IT Rules 2021 & Bletchley/GPAI governance principles.',
        variant: 'caution',
      },
    },
    {
      id: 'it-quantum',
      heading: '2. Quantum Computing, Quantum Communication & National Quantum Mission',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'it-p3',
          text: 'While classical transistors switch deterministically between 0 and 1, quantum computing harnesses three quantum-mechanical phenomena: (1) Superposition—a qubit exists in a coherent linear combination of |0⟩ and |1⟩ simultaneously, allowing n qubits to represent 2ⁿ basis states at once; (2) Entanglement—linking qubits so measuring one instantaneously determines its partner’s state regardless of distance; and (3) Quantum Interference—amplifying correct solution amplitudes while cancelling wrong paths.',
          keyPoint: true,
        },
        {
          id: 'it-p4',
          text: 'Hardware modalities include Superconducting transmon qubits (cooled near ~15 mK in dilution refrigerators), Trapped-ion qubits, Photonic qubits, Neutral atoms, and Topological qubits. Because qubits suffer rapid Decoherence from thermal/electromagnetic noise, Error Correction requires many noisy physical qubits to encode one fault-tolerant logical qubit.',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'classical-vs-quantum-table',
            caption: 'Classical Computing vs Quantum Computing & Security Implications',
            headers: ['Dimension', 'Classical Computer', 'Quantum Computer'],
            rows: [
              ['Fundamental Unit', 'Bit (strictly 0 or 1 via CMOS voltage levels)', 'Qubit (coherent superposition α|0⟩ + β|1⟩ via spin/superconductor/photon)'],
              ['Scaling of States', 'n bits store 1 of 2ⁿ states at a time', 'n entangled qubits represent 2ⁿ states simultaneously'],
              ['Optimal Domains', 'Deterministic arithmetic, databases, web servers, standard ERP/AI training', 'Molecular/battery chemistry simulation, optimization, prime factorization (Shor’s), unstructured search (Grover’s)'],
              ['Cryptographic Impact', 'RSA-2048 & ECC secure for millennia on classical supercomputers', 'Shor’s algorithm can break RSA/ECC—necessitating Post-Quantum Cryptography (PQC) & Quantum Key Distribution (QKD)'],
              ['Indian Initiative', 'National Supercomputing Mission (PARAM Siddhi-AI, AIRAWAT)', 'National Quantum Mission (NQM, 2023–2031): 50–1,000 qubits + 2,000 km QKD network'],
            ],
          },
        },
      ],
    },
    {
      id: 'it-5g-6g-blockchain',
      heading: '3. Next-Gen Telecom (5G/6G, Edge Computing), Web3 & Blockchain',
      kind: 'classification',
      paragraphs: [
        {
          id: 'it-p5',
          text: '5G wireless networks operate across Low-band (<1 GHz wide rural coverage), Mid-band (1–6 GHz capacity–coverage sweet spot), and Millimetre-wave (>24 GHz ultra-high multi-Gbps throughput over short ranges). Key architectural shifts include Standalone (SA) 5G cores, Network Slicing (virtualized dedicated QoS lanes for autonomous factories or telesurgery), Massive MIMO beamforming, and Edge Computing (processing IoT telemetry locally at cell towers rather than distant clouds to slash latency). India’s Bharat 6G Vision targets terahertz frequencies, non-terrestrial satellite integration, and indigenous IP by 2030.',
        },
        {
          id: 'it-p6',
          text: 'Blockchain is an append-only, cryptographically hashed Distributed Ledger Technology (DLT) eliminating central intermediaries via consensus mechanisms: Proof-of-Work (PoW—computationally energy-intensive mining) versus Proof-of-Stake (PoS—energy-efficient validator staking). Beyond speculative cryptocurrencies, permissioned blockchains power smart contracts, supply-chain traceability, land-title registries, and RBI’s CBDC (e-Rupee) wholesale/retail pilots. Non-Fungible Tokens (NFTs) certify unique digital provenance.',
        },
      ],
    },
    {
      id: 'it-dpi-semiconductors',
      heading: '4. Digital Public Infrastructure (DPI) & India Semiconductor Mission',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'it-p7',
          text: 'India’s open-API, interoperable Digital Public Infrastructure ("India Stack") has emerged as a global G20 benchmark: Identity layer (Aadhaar), Payments layer (UPI/NPCI), Paperless Consent layer (DigiLocker, Account Aggregator), Health layer (ABDM), and Open Commerce/Mobility layer (ONDC), governed under the Digital Personal Data Protection (DPDP) Act, 2023 (Data Fiduciaries, explicit consent, Data Protection Board of India).',
        },
        {
          id: 'it-p8',
          text: 'Recognizing silicon chips as the bedrock of AI, defence, and EVs, the India Semiconductor Mission (ISM) builds domestic capability across mature logic nodes (28 nm–65 nm fabs for automotive/power electronics), compound semiconductors (SiC/GaN), and ATMP/OSAT chip packaging—supported by the Design Linked Incentive (DLI) scheme and indigenous RISC-V microprocessors (IIT Madras SHAKTI and C-DAC VEGA).',
        },
      ],
    },
    {
      id: 'it-nanotech',
      heading: '5. Nanotechnology: Scale Effects, Synthesis & Applications',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'it-p9',
          text: 'Nanotechnology engineers materials with at least one dimension between 1 and 100 nanometres (1 nm = 10⁻⁹ m; a human hair is ~80,000 nm wide). At the nanoscale, two physical regimes alter material behaviour: (1) Extreme Surface-Area-to-Volume Ratio enhances catalytic reactivity and drug-loading capacity, and (2) Quantum Confinement discretizes electronic energy levels, making optical absorption/emission size-dependent (Quantum Dots).',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'nanotech-synthesis-apps',
          title: 'Nanomaterial Fabrication Approaches & Sectoral Applications',
          steps: [
            {
              step: 1,
              title: 'Top-Down Synthesis',
              detail: 'Carves bulk solids down to nanoscale via extreme UV photolithography (sub-5 nm CPU transistors), ball milling, or laser ablation.',
            },
            {
              step: 2,
              title: 'Bottom-Up Self-Assembly',
              detail: 'Builds nanostructures atom-by-atom via Chemical Vapour Deposition (CVD for graphene/CNTs), sol-gel chemistry, or molecular self-assembly.',
            },
            {
              step: 3,
              title: 'Targeted Nanomedicine & Agriculture',
              detail: 'Lipid nanoparticles (mRNA vaccines), gold nanoshells (tumour photothermal therapy), and Nano-Urea / Nano-DAP (higher foliar absorption, lower soil leaching).',
            },
            {
              step: 4,
              title: 'Clean Energy & Environment',
              detail: 'TiO₂ photocatalytic coatings, carbon-nanotube supercapacitors, and nanoporous membranes for heavy-metal/desalination filtration.',
            },
          ],
        },
      ],
    },
    {
      id: 'it-ar-vr-robotics',
      heading: '6. Extended Reality (AR/VR), IoT, Robotics & 3D Printing',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'it-p10',
          text: 'Industry 4.0 converges Cyber-Physical Systems across Virtual Reality (immersive simulated environments), Augmented Reality (digital overlays on real-world views, e.g., surgical/industrial maintenance), Digital Twins (real-time sensor-fed virtual replicas of bridges, grids, or jet engines), Additive Manufacturing (3D printing layer-by-layer—such as Agnikul’s single-piece 3D-printed rocket engine and 3D-printed concrete structures), and Autonomous Drones governed by India’s liberalized Drone Rules, 2021 (DigitalSky, PLI scheme, SVAMITVA land mapping).',
        },
      ],
    },
    {
      id: 'it-challenges',
      heading: '7. Governance, Privacy, Sustainability & Geopolitical Challenges',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'it-p11',
          text: 'Frontier tech brings formidable risks: AI data centres consume immense electricity and cooling water; semiconductor fabs require ultra-pure water and uninterrupted power; nanomaterials raise poorly understood bio-persistence and inhalation toxicity concerns (nano-safety); algorithmic opacity challenges due process; and export controls on EUV lithography and high-end AI GPUs highlight technological sovereignty bottlenecks.',
        },
      ],
    },
    {
      id: 'it-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'it-p12',
          text: 'Quick-revision matrix for emerging technologies:',
        },
      ],
      bulletPoints: [
        'Quantum: Superposition + Entanglement; NQM (2023–31) targets 50–1,000 physical qubits & 2,000 km QKD; QKD detects eavesdropping physically vs PQC uses quantum-resistant classical math.',
        'AI: Transformers & Diffusion drive GenAI; IndiaAI Mission (2024) provides 10,000+ GPUs, AIKosh, and indigenous LLMs; BHASHINI covers 22 Scheduled languages.',
        '5G/6G & DPI: 5G uses Network Slicing, Massive MIMO, Edge Computing; India Stack (Aadhaar–UPI–DigiLocker–ONDC) governed with DPDP Act 2023.',
        'Semiconductors: ISM supports fabs & OSAT/ATMP + DLI + SHAKTI/VEGA RISC-V chips.',
        'Nanotech: 1–100 nm scale; Top-down (lithography) vs Bottom-up (CVD/self-assembly); Quantum dots, Lipid nanoparticles, Nano-Urea.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-it-nqm',
      title: 'National Quantum Mission (NQM) & IndiaAI Mission Official Releases',
      institution: 'Department of Science & Technology (DST) & Ministry of Electronics and IT (MeitY)',
      chapterOrDocument: 'NQM Thematic Hubs (2023–2031) & IndiaAI Pillars (2024)',
      url: 'https://dst.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-it-meity',
      title: 'India Semiconductor Mission (ISM), Digital India & DPDP Act 2023',
      institution: 'Ministry of Electronics and Information Technology (MeitY), Government of India',
      chapterOrDocument: 'Semiconductor Policy, DPI & Data Protection Framework',
      url: 'https://www.meity.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-it-ncert',
      title: 'Chemistry / Physics (Class XII) & Computer Science Reference',
      institution: 'NCERT',
      chapterOrDocument: 'Communication Systems, Semiconductors & Surface/Nano Chemistry Concepts',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-sci-it-1',
      topicId: 'sci-it-ai-nano-emerging',
      subjectId: 'science-technology',
      question:
        'How does Quantum Key Distribution (QKD) differ from Post-Quantum Cryptography (PQC) in securing communications against future quantum computers?',
      options: [
        'QKD relies on quantum-mechanical laws (disturbing a photon state reveals eavesdropping) to distribute keys over optical channels, whereas PQC uses classical mathematical algorithms running on existing hardware that resist quantum attacks.',
        'QKD works exclusively on 2G copper telephone wires without optical fibres.',
        'PQC requires cooling every smartphone to near absolute zero.',
        'QKD encrypts files using Proof-of-Work blockchain mining.',
      ],
      correctIndex: 0,
      explanation:
        'QKD leverages quantum physics (measurement disturbance and the No-Cloning Theorem) to detect interception during key exchange over fibre or satellite, while PQC (standardized by NIST using lattice-based math) runs on conventional classical computers.',
      incorrectOptionExplanations: {
        1: 'QKD requires quantum optical channels (optical fibres or free-space satellites), not legacy copper wires.',
        2: 'PQC runs on standard classical processors at room temperature; dilution refrigerators are for superconducting quantum processors.',
        3: 'QKD is grounded in quantum photon states, not blockchain PoW mining.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-it-2',
      topicId: 'sci-it-ai-nano-emerging',
      subjectId: 'science-technology',
      question:
        'Why do nanomaterials (1–100 nm) such as Quantum Dots or gold nanoparticles exhibit markedly different optical and catalytic properties compared to bulk samples of the exact same element?',
      options: [
        'Because their atomic nuclei undergo spontaneous nuclear fusion at 50 nm',
        'Because dramatically higher surface-area-to-volume ratios and quantum confinement alter electronic energy band gaps and surface reactivity',
        'Because nanomaterials lose all protons and neutrons',
        'Because nanotechnology turns non-metals into noble gases',
      ],
      correctIndex: 1,
      explanation:
        'At 1–100 nm, a large fraction of atoms sit on the surface (boosting catalysis) and spatial confinement quantizes electron energy levels, shifting optical fluorescence colour with particle size.',
      incorrectOptionExplanations: {
        0: 'Nanoscale changes are electronic and surface-structural, not nuclear fusion.',
        2: 'Nanoparticles retain complete atomic nuclei.',
        3: 'Elemental identity remains unchanged at the nanoscale.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-it-3',
      topicId: 'sci-it-ai-nano-emerging',
      subjectId: 'science-technology',
      question:
        'With reference to 5G wireless architecture, what does "Network Slicing" enable?',
      options: [
        'Physically cutting underground submarine optical cables',
        'Partitioning a single shared physical 5G network into multiple isolated virtual end-to-end networks tailored to distinct latency, bandwidth, and reliability requirements',
        'Banning all 4G LTE devices from connecting to telecom towers',
        'Converting microwave signals into gamma rays',
      ],
      correctIndex: 1,
      explanation:
        'Network slicing uses Software-Defined Networking (SDN) and Network Functions Virtualization (NFV) to allocate dedicated virtualized QoS slices—for example, ultra-low-latency URLLC for remote surgery alongside high-density mMTC for smart meters.',
      incorrectOptionExplanations: {
        0: 'Network slicing is a software-virtualized core/RAN capability, not physical cable cutting.',
        2: 'Non-Standalone 5G even coexists with 4G LTE cores.',
        3: '5G operates in RF/microwave/mmWave bands, never ionizing gamma rays.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-it-4',
      topicId: 'sci-it-ai-nano-emerging',
      subjectId: 'science-technology',
      question:
        'Which four thematic domains form the four Thematic Hubs (T-Hubs) under India’s National Quantum Mission (NQM, 2023–2031)?',
      options: [
        'Quantum Computing, Quantum Communication, Quantum Sensing & Metrology, and Quantum Materials & Devices',
        'Quantum Mining, Cryptocurrency, Social Media AI, and Nuclear Rockets',
        '5G Towers, Coal Gasification, Hydroponics, and Monoclonal Antibodies',
        'Space Tourism, Undersea Cables, Blockchain Voting, and Superconductors only',
      ],
      correctIndex: 0,
      explanation:
        'NQM establishes four T-Hubs hosted at premier Indian institutes covering Quantum Computing (IISc Bengaluru), Quantum Communication (IIT Madras/C-DOT), Quantum Sensing & Metrology (IIT Bombay), and Quantum Materials & Devices (IIT Delhi).',
      incorrectOptionExplanations: {
        1: 'Cryptocurrency and nuclear rockets are not NQM thematic hubs.',
        2: 'Those belong to other telecom, energy, and biotech sectors.',
        3: 'Only superconducting/quantum materials form one aspect; the four official NQM verticals are Computing, Communication, Sensing & Metrology, and Materials & Devices.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-it-5',
      topicId: 'sci-it-ai-nano-emerging',
      subjectId: 'science-technology',
      question:
        'In the context of India’s Digital Public Infrastructure (DPI) and AI ecosystem, what is the primary function of "BHASHINI"?',
      options: [
        'Designing 5 nm silicon lithography fabs in Gujarat',
        'Providing AI-enabled speech-to-speech translation and language datasets across Indian languages to bridge the digital linguistic divide',
        'Monitoring orbital space debris around Geostationary Orbit',
        'Regulating nuclear waste vitrification at Kalpakkam',
      ],
      correctIndex: 1,
      explanation:
        'The National Language Translation Mission (BHASHINI) under MeitY builds open datasets, ASR, and neural machine translation models enabling voice-based digital access across 22 Scheduled Indian languages.',
      incorrectOptionExplanations: {
        0: 'Semiconductor fabs are supported under the India Semiconductor Mission (ISM), not BHASHINI.',
        2: 'Orbital debris tracking is handled by ISRO’s Project NETRA.',
        3: 'Nuclear waste management is handled by DAE/BARC.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'RBI Grade B Phase I'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
