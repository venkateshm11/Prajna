import type { StudyTopic } from '../../types/content';

export const secCybersecurityArchitecture: StudyTopic = {
  id: 'sec-cybersecurity-architecture',
  subjectId: 'internal-security',
  unitId: 'sec-u1',
  unitTitle: 'Internal Threats, Borders & Security Apparatus',
  chapterId: 'sec-c1',
  chapterTitle: 'Cybersecurity Threats, NCIIPC & CERT-In Framework',
  title: 'Cybersecurity Architecture, Critical Information Infrastructure & Cyber Warfare',
  description:
    'Comprehensive study of India’s cybersecurity landscape: threat taxonomy (APTs, ransomware, zero-day exploits, supply-chain attacks), Information Technology Act 2000 provisions, National Cyber Security Policy, and institutional mandates of CERT-In, NCIIPC, I4C, and Defence Cyber Agency.',
  syllabusMapping: ['upsc-gs3-sec-cyber'],
  examTags: ['UPSC Mains GS III'],
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  contentVersion: '1.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'science-technology',
      rationale: 'Encryption standards, AI-enabled cyber defence, quantum-safe cryptography, and telecom/5G security.',
    },
    {
      subjectId: 'governance',
      rationale: 'Digital Public Infrastructure (DPI) resilience, DPDP Act 2023 data governance, and e-governance continuity.',
    },
    {
      subjectId: 'banking-awareness',
      rationale: 'Payment gateway security, RBI Cyber Security Framework for banks, and UPI/RTGS fraud prevention.',
    },
  ],
  importantFacts: [
    'Section 70 of the Information Technology Act, 2000 empowers the appropriate Government to declare any computer resource affecting Critical Information Infrastructure (CII) as a "Protected System", with unauthorized access punishable by imprisonment up to 10 years and fine.',
    'Section 70A of the IT Act (inserted via the 2008 Amendment) provides the statutory basis for the National Critical Information Infrastructure Protection Centre (NCIIPC), operationalized in 2014 under the National Technical Research Organisation (NTRO).',
    'NCIIPC oversees six designated Critical Sectors: Power & Energy; Banking, Financial Services & Insurance (BFSI); Telecom; Transport; Government; and Strategic & Public Enterprises.',
    'Section 70B of the IT Act designates the Indian Computer Emergency Response Team (CERT-In) under MeitY as the national nodal agency for cyber incident response, vulnerability advisories, and Cyber Swachhta Kendra.',
    'Under CERT-In’s April 2022 Directions (effective June 2022) issued under Section 70B(6), service providers, intermediaries, data centres, and corporate bodies must report specified cybersecurity incidents within 6 hours of noticing or being notified.',
    'Section 66F of the IT Act defines and criminalizes "cyber terrorism" against the unity, integrity, security, or sovereignty of India, carrying punishment up to imprisonment for life.',
    'The Indian Cyber Crime Coordination Centre (I4C) under the Ministry of Home Affairs operates the National Cyber Crime Reporting Portal (cybercrime.gov.in) and the Citizen Financial Cyber Fraud Reporting and Management System (helpline 1930).',
  ],
  sections: [
    {
      id: 'sec-cyber-intro',
      heading: '1. Cyberspace as the Fifth Domain of National Security',
      kind: 'introduction',
      paragraphs: [
        {
          id: 'sec-cyber-p1',
          text: 'Modern national security extends beyond land, sea, air, and space into cyberspace—an interconnected substrate of submarine cables, cloud infrastructure, industrial control systems (ICS/SCADA), satellite links, and citizen-facing Digital Public Infrastructure (DPI). Because critical utilities such as power grids, railway signalling, civil aviation, and real-time payment rails (UPI, RTGS, NEFT) rely on networked software, cyber disruptions directly translate into kinetic, economic, and strategic vulnerability.',
          keyPoint: true,
        },
        {
          id: 'sec-cyber-p2',
          text: 'India faces an asymmetric threat environment characterized by high digitization density combined with uneven cyber hygiene across state departments, micro, small, and medium enterprises (MSMEs), and legacy municipal infrastructure. State-sponsored espionage, financially driven ransomware syndicates, and hacktivist defacements operate across borders, challenging traditional territorial policing models.',
        },
      ],
      callout: {
        title: 'Mains GS III Framing',
        body: 'In UPSC answers, distinguish between "cybercrime" (financially or personally motivated offences handled primarily by police/I4C), "cyberattacks on CII" (handled by NCIIPC and sectoral CERTs), and "cyber warfare/espionage" (involving state actors, NTRO, and Defence Cyber Agency).',
        variant: 'exam-tip',
      },
    },
    {
      id: 'sec-cyber-taxonomy',
      heading: '2. Taxonomy of Cyber Threats & Hybrid Attack Vectors',
      kind: 'classification',
      paragraphs: [
        {
          id: 'sec-cyber-p3',
          text: 'Threat actors exploit technical vulnerabilities, human error, and third-party vendor trust chains. Understanding the operational mechanics of major threat vectors is essential for designing layered defence-in-depth.',
        },
      ],
      subtopics: [
        {
          id: 'sec-cyber-sub1',
          heading: 'A. Ransomware & Double/Triple Extortion',
          paragraphs: [
            {
              id: 'sec-cyber-p4',
              text: 'Ransomware encrypts victim files or entire enterprise networks and demands cryptocurrency payment for decryption keys. Contemporary Ransomware-as-a-Service (RaaS) groups combine encryption with data exfiltration ("double extortion") and DDoS threats or customer harassment ("triple extortion"), targeting hospitals, power utilities, and municipal bodies.',
            },
          ],
        },
        {
          id: 'sec-cyber-sub2',
          heading: 'B. Advanced Persistent Threats (APTs) & Espionage',
          paragraphs: [
            {
              id: 'sec-cyber-p5',
              text: 'APTs are stealthy, well-resourced, typically state-sponsored campaigns that maintain prolonged unauthorized presence inside strategic targets—such as defence R&D networks, telecom core routers, and energy load-dispatch centres—to conduct intelligence gathering or pre-position destructive payloads ("living off the land" techniques).',
            },
          ],
        },
        {
          id: 'sec-cyber-sub3',
          heading: 'C. Zero-Day Exploits, Supply-Chain Attacks & DDoS',
          paragraphs: [
            {
              id: 'sec-cyber-p6',
              text: 'Zero-day vulnerabilities are software flaws unknown to the vendor and lacking patches at the time of exploitation. Supply-chain compromises inject malicious code into trusted software updates or hardware firmware, cascading across thousands of downstream users. Distributed Denial of Service (DDoS) attacks overwhelm target servers via compromised IoT botnets, disrupting e-governance portals and banking front-ends.',
            },
          ],
        },
        {
          id: 'sec-cyber-sub4',
          heading: 'D. Social Engineering, Deepfakes & Information Warfare',
          paragraphs: [
            {
              id: 'sec-cyber-p7',
              text: 'Spear-phishing, business email compromise (BEC), SIM-swapping, and AI-generated voice/video deepfakes bypass perimeter firewalls by targeting human trust. At the strategic level, coordinated disinformation campaigns weaponize social media algorithms to polarize communities and undermine confidence in democratic and financial institutions.',
            },
          ],
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'cyber-threat-matrix',
            caption: 'Threat Matrix: Cyber Attack Vectors, Targets & Strategic Impact',
            headers: ['Threat Type', 'Primary Mechanism', 'Typical Targets', 'Impact Category'],
            rows: [
              [
                'Advanced Persistent Threat (APT)',
                'Multi-stage intrusion, credential harvesting, lateral movement, long dwell time',
                'Defence establishments, ministries, power grids, telecom cores',
                'Strategic espionage, sabotage pre-positioning',
              ],
              [
                'Ransomware (RaaS)',
                'Phishing/RDP exploits, asymmetric encryption + data exfiltration',
                'Healthcare, BFSI, manufacturing, public utilities',
                'Service paralysis, financial extortion, data leaks',
              ],
              [
                'Supply-Chain Compromise',
                'Trojanized software updates, compromised open-source libraries or hardware chips',
                'Government vendors, enterprise IT ecosystems',
                'Systemic multi-organization breach',
              ],
              [
                'ICS / SCADA Intrusion',
                'Bridging air-gapped OT networks via USBs or remote maintenance links',
                'Substations, dams, refineries, nuclear & rail signalling',
                'Physical equipment damage, safety hazards',
              ],
              [
                'DDoS & Botnet Swarms',
                'Volumetric traffic floods from hijacked IoT/router devices',
                'E-governance portals, exchanges, banking APIs',
                'Availability loss, distraction during intrusions',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'sec-cyber-legal',
      heading: '3. Statutory & Legal Framework: Information Technology Act, 2000 & Allied Laws',
      kind: 'articles-legislation',
      paragraphs: [
        {
          id: 'sec-cyber-p8',
          text: 'The Information Technology Act, 2000 (significantly amended in 2008) forms the primary statutory backbone for cybercrime deterrence, electronic evidence, intermediary due diligence, and Critical Information Infrastructure protection. It operates alongside the Bharatiya Nyaya Sanhita (BNS), 2023 (which replaced IPC fraud/forgery provisions), the Digital Personal Data Protection (DPDP) Act, 2023, and the Telecommunications Act, 2023.',
          keyPoint: true,
        },
      ],
      bulletPoints: [
        'Section 43 & Section 66: Civil liability and criminal penalties for unauthorized access, data theft, malware introduction, or denial of access to computer systems.',
        'Section 66C & 66D: Punishment for identity theft and cheating by personation using computer resources (commonly invoked in phishing and digital impersonation frauds).',
        'Section 66F (Cyber Terrorism): Criminalizes acts intended to threaten unity, integrity, security, or sovereignty of India, or strike terror through denial of access, unauthorized penetration of sensitive data, or disruption of essential supplies/services; punishable up to life imprisonment.',
        'Section 69: Empowers Central/State Governments to issue reasoned written directions for interception, monitoring, or decryption of information in the interest of sovereignty, defence, security of the State, or public order.',
        'Section 69A: Empowers the Central Government to block public access to websites, apps, or online information on grounds mirroring Article 19(2) restrictions (followed by Shreya Singhal v. Union of India, 2015 safeguards).',
        'Section 70, 70A & 70B: Statutory triad creating Protected Systems (Sec 70), NCIIPC as nodal CII agency (Sec 70A), and CERT-In as national incident-response body with mandatory reporting powers (Sec 70B).',
        'Section 79 & IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021: Conditions for intermediary "safe harbour" immunity, requiring due diligence, grievance redressal, and traceability of first originator for serious offences.',
      ],
    },
    {
      id: 'sec-cyber-institutions',
      heading: '4. India’s Institutional Cybersecurity Architecture',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'sec-cyber-p9',
          text: 'India follows a federated, functionally specialized institutional architecture spanning civilian incident response, critical infrastructure defence, criminal law enforcement, military cyber operations, and sectoral regulation.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'cyber-institutional-architecture',
            caption: 'Institutional Mandates Across India’s Cybersecurity Ecosystem',
            headers: ['Institution', 'Administrative Home / Statutory Basis', 'Core Operational Mandate'],
            rows: [
              [
                'National Cyber Security Coordinator (NCSC)',
                'National Security Council Secretariat (NSCS), PMO',
                'Apex coordination across ministries, intelligence agencies, private sector, and international cyber diplomacy',
              ],
              [
                'NCIIPC',
                'NTRO (PMO) / Section 70A, IT Act 2000',
                'Protection of Critical Information Infrastructure ("Protected Systems") across 6 designated sectors; threat intelligence & baseline audits',
              ],
              [
                'CERT-In',
                'MeitY / Section 70B, IT Act 2000',
                '24×7 incident response, vulnerability notes, Cyber Swachhta Kendra (botnet cleaning), Cyber Crisis Management Plan (CCMP), and 6-hour incident reporting',
              ],
              [
                'I4C (Indian Cyber Crime Coordination Centre)',
                'Ministry of Home Affairs (MHA)',
                'National cybercrime portal, 1930 financial fraud helpline, Joint Cyber Crime Coordination Teams (JCCTs), digital forensics capacity for State police',
              ],
              [
                'Defence Cyber Agency (DCyA)',
                'Ministry of Defence (Tri-Service)',
                'Securing military command networks, defensive/offensive military cyber capabilities, and joint cyber exercises',
              ],
              [
                'Sectoral Regulators & CERTs (RBI, SEBI, IRDAI, CEA, DoT)',
                'Respective sectoral statutes (RBI Act, SEBI Act, etc.)',
                'Mandating sector-specific cyber resilience frameworks (e.g., RBI Cyber Security Framework for banks, CSIRT-Power, CERT-Fin)',
              ],
            ],
          },
        },
        {
          type: 'hierarchy',
          id: 'cyber-governance-hierarchy',
          title: 'Multi-Tier Cyber Governance & Response Hierarchy in India',
          root: {
            label: 'Prime Minister’s Office / National Security Council (NSC)',
            note: 'Strategic policy direction via National Cyber Security Coordinator (NCSC) at NSCS',
            children: [
              {
                label: 'CII & Strategic Intelligence (NTRO / NCIIPC)',
                note: 'Sec 70A IT Act — 6 Critical Sectors & Protected Systems',
              },
              {
                label: 'National Incident Response (MeitY / CERT-In)',
                note: 'Sec 70B IT Act — Advisories, CCMP, CSIRT-Fin/Power & Sectoral CERTs',
              },
              {
                label: 'Law Enforcement & Cyber Policing (MHA / I4C & State Cyber Cells)',
                note: '1930 Helpline, cybercrime.gov.in, NIA for cyber-terrorism',
              },
              {
                label: 'Military Cyber Defence (MoD / Defence Cyber Agency)',
                note: 'Tri-service cyber operations & defence network hardening',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'sec-cyber-policy-directions',
      heading: '5. Policy Milestones, CERT-In 2022 Directions & Cyber Exercises',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'sec-cyber-p10',
          text: 'The National Cyber Security Policy (2013) laid the early blueprint for creating a secure cyber ecosystem, protecting CII, building a 500,000-strong cybersecurity workforce, and promoting indigenous security testing. Subsequent operational updates—including the Cyber Crisis Management Plan (CCMP), the National Cyber Security Strategy (formulated under NSCS), and the CERT-In Directions of April 2022—tightened incident visibility and compliance.',
        },
        {
          id: 'sec-cyber-p11',
          text: 'Under the April 2022 Directions (issued under Section 70B(6) of the IT Act), entities must synchronize system clocks via Network Time Protocol (NTP) servers of NIC/NPL, retain ICT system logs securely for a rolling 180-day period within Indian jurisdiction, report specified incidents (such as ransomware, data breaches, targeted scanning, or attacks on IoT/OT) within 6 hours, and maintain verified KYC records for VPN, cloud, and virtual asset providers.',
        },
      ],
      bulletPoints: [
        'Cyber Swachhta Kendra: Operated by CERT-In to detect botnet-infected endpoints via ISP telemetry and offer free malware removal tools.',
        'National Cyber Exercises (e.g., Bharat NCX, SynergY, Cyber Surakshit Bharat): Joint simulations run by NSCS, CERT-In, and Rashtriya Raksha University/NeGD to test incident playbooks across government CISOs.',
        'Trusted Sources Directive (National Security Directive on Telecommunication Sector): Mandates telecom operators to procure network gear only from trusted vendors vetted by the NCSC.',
      ],
    },
    {
      id: 'sec-cyber-cii-protection',
      heading: '6. Protecting Critical Information Infrastructure (CII) & Digital Public Infrastructure',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'sec-cyber-p12',
          text: 'The IT Act defines Critical Information Infrastructure as any computer resource whose incapacitation or destruction would have a debilitating impact on national security, economy, public health, or safety. NCIIPC’s five-pillar CII protection methodology focuses on: (1) Planning & Governance, (2) Risk Assessment & Asset Identification, (3) Security Architecture & Controls (including OT-IT segmentation), (4) Incident Detection & Response, and (5) Continuous Audits & Capacity Building.',
        },
        {
          id: 'sec-cyber-p13',
          text: 'Equally critical is India’s Digital Public Infrastructure (Aadhaar, UPI, DigiLocker, CoWIN, ONDC). While DPI accelerates financial inclusion and governance efficiency, it concentrates high-value identity and payment metadata. Safeguarding DPI requires zero-trust architecture, hardware security modules (HSMs), tokenization, regular red-teaming, and strict purpose-limitation under the DPDP Act, 2023.',
        },
      ],
      callout: {
        title: 'OT vs. IT Convergence Risk',
        body: 'Industrial Control Systems (ICS/SCADA) in power grids and refineries were historically air-gapped Operational Technology (OT). Connecting OT to corporate IT networks for remote telemetry creates high-consequence pathways for cyber-physical disruption.',
        variant: 'concept',
      },
    },
    {
      id: 'sec-cyber-intl',
      heading: '7. International Cyber Cooperation & Jurisdictional Challenges',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'sec-cyber-p14',
          text: 'Cyberspace is borderless, yet criminal evidence and server infrastructure sit across foreign jurisdictions. Law enforcement agencies often face months-long delays under Mutual Legal Assistance Treaties (MLATs) when requesting subscriber logs or IP attribution from overseas platforms.',
        },
        {
          id: 'sec-cyber-p15',
          text: 'India engages actively in the UN Open-Ended Working Group (OEWG) on ICT security, the Quad Senior Cyber Group, and the Counter Ransomware Initiative (CRI), while signing bilateral CERT-to-CERT MoUs. On the Budapest Convention on Cybercrime (Council of Europe), India has historically stayed outside due to sovereignty concerns over trans-border data access (Article 32(b)) and lack of participation in drafting, preferring a balanced UN cybercrime framework alongside bilateral MLAT modernization.',
        },
      ],
    },
    {
      id: 'sec-cyber-challenges',
      heading: '8. Structural Vulnerabilities, Gaps & Way Forward',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'sec-cyber-p16',
          text: 'Despite robust apex institutions, operational execution reveals structural bottlenecks at state, sectoral, and enterprise levels that require sustained institutional reform.',
        },
      ],
      bulletPoints: [
        'Skill Deficit & Police Capacity: Severe shortage of certified cybersecurity auditors, threat hunters, and trained digital forensics examiners in State police stations.',
        'Legacy Software & MSME Exposure: Widespread reliance on unpatched operating systems and pirated software in local bodies, cooperative banks, and supply-chain MSMEs.',
        'Fragmented Accountability: Overlapping mandates among MeitY (CERT-In), NTRO (NCIIPC), MHA (I4C), and sectoral regulators can slow unified crisis attribution during hybrid incidents.',
        'Emerging Quantum & AI Threats: Adversarial AI enables automated exploit discovery and hyper-realistic phishing, while future quantum computers threaten current RSA/ECC public-key encryption ("harvest now, decrypt later" risk).',
        'Way Forward: Accelerate transition to Zero-Trust Architecture and Post-Quantum Cryptography (PQC); operationalize State-level CERTs integrated with CERT-In; incentivize indigenous cybersecurity R&D; and mandate cyber-insurance and third-party supply-chain audits for critical vendors.',
      ],
    },
    {
      id: 'sec-cyber-summary',
      heading: '9. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'sec-cyber-p17',
          text: 'India’s cybersecurity governance anchors on the IT Act, 2000 (Sections 66F, 69, 69A, 70, 70A, 70B), executed by an institutional triad: CERT-In for civilian/national incident response (6-hour reporting rule), NCIIPC for protecting Critical Information Infrastructure across 6 core sectors, and I4C (MHA) for cybercrime policing (1930 helpline), backed by the Defence Cyber Agency for military networks and NCSC for apex strategic coordination.',
          keyPoint: true,
        },
      ],
    },
  ],
  references: [
    {
      id: 'ref-sec-itact',
      title: 'The Information Technology Act, 2000 (as amended by IT Amendment Act, 2008)',
      institution: 'Ministry of Electronics and Information Technology (MeitY), Government of India',
      chapterOrDocument: 'Sections 43, 66, 66F, 69, 69A, 70, 70A, 70B & 79',
      url: 'https://www.meity.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sec-certin',
      title: 'CERT-In Cyber Security Directions (28 April 2022) & Cyber Swachhta Kendra Guidelines',
      institution: 'Indian Computer Emergency Response Team (CERT-In)',
      chapterOrDocument: 'Directions under Section 70B(6) of the IT Act, 2000',
      url: 'https://www.cert-in.org.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sec-nciipc-i4c',
      title: 'Guidelines for Protection of Critical Information Infrastructure & Annual Report (Cyber Crime)',
      institution: 'NCIIPC (NTRO) / Ministry of Home Affairs (I4C)',
      chapterOrDocument: 'CII Identification & I4C Operational Framework',
      url: 'https://www.mha.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-sec-cyber-1',
      topicId: 'sec-cybersecurity-architecture',
      subjectId: 'internal-security',
      question:
        'Which agency serves as India’s statutory national nodal agency specifically mandated under Section 70A of the Information Technology Act, 2000 to protect Critical Information Infrastructure (CII)?',
      options: ['CERT-In', 'NCIIPC', 'I4C', 'Defence Cyber Agency'],
      correctIndex: 1,
      explanation:
        'Section 70A of the IT Act, 2000 (inserted in 2008) provides the statutory mandate for the National Critical Information Infrastructure Protection Centre (NCIIPC), operating under NTRO to safeguard notified Protected Systems across six critical sectors.',
      incorrectOptionExplanations: {
        0: 'CERT-In is designated under Section 70B for national cyber incident response and advisories, not specifically as the Section 70A CII nodal agency.',
        2: 'I4C is an MHA initiative for coordinating law enforcement against cybercrime, not a Section 70A statutory CII body.',
        3: 'The Defence Cyber Agency is a tri-service military formation under the Ministry of Defence for military cyber operations.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-cyber-2',
      topicId: 'sec-cybersecurity-architecture',
      subjectId: 'internal-security',
      question:
        'Under the CERT-In Directions issued in April 2022 under Section 70B(6) of the IT Act, 2000, what is the mandatory timeframe within which service providers, intermediaries, data centres, and body corporates must report specified cybersecurity incidents to CERT-In?',
      options: ['24 hours', '6 hours', '48 hours', '72 hours'],
      correctIndex: 1,
      explanation:
        'CERT-In’s April 2022 Directions mandate reporting of specified cybersecurity incidents within 6 hours of noticing such incidents or being brought to notice about them, along with 180-day log retention in Indian jurisdiction.',
      incorrectOptionExplanations: {
        0: '24 hours is incorrect; CERT-In tightened reporting to 6 hours to enable rapid containment.',
        2: '48 hours is incorrect and exceeds the 6-hour statutory direction.',
        3: '72 hours is the standard under EU GDPR for data breaches, not the CERT-In incident reporting mandate.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-cyber-3',
      topicId: 'sec-cybersecurity-architecture',
      subjectId: 'internal-security',
      question:
        'Which provision of the Information Technology Act, 2000 specifically defines and punishes "cyber terrorism" against the unity, integrity, security, or sovereignty of India?',
      options: ['Section 43A', 'Section 66F', 'Section 69A', 'Section 79'],
      correctIndex: 1,
      explanation:
        'Section 66F of the IT Act, 2000 defines cyber terrorism—including denial of access, unauthorized penetration, or disruption of essential supplies/Critical Information Infrastructure with intent to threaten national security or strike terror—and prescribes punishment up to imprisonment for life.',
      incorrectOptionExplanations: {
        0: 'Section 43A dealt with compensation for failure to protect sensitive personal data (superseded by the DPDP Act, 2023).',
        2: 'Section 69A empowers the Central Government to issue directions for blocking public access to online information.',
        3: 'Section 79 provides conditional "safe harbour" exemption from liability for intermediaries.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-cyber-4',
      topicId: 'sec-cybersecurity-architecture',
      subjectId: 'internal-security',
      question:
        'Consider the six Critical Sectors designated for Critical Information Infrastructure protection under NCIIPC. Which of the following sets accurately falls within those six designated sectors?',
      options: [
        'Power & Energy; Banking, Financial Services & Insurance (BFSI); Telecom; Transport',
        'Social Media Platforms; E-Commerce Retail; Film Production; Hospitality',
        'Agriculture Cooperatives; Municipal Parks; Private Coaching; Print Media',
        'Cryptocurrency Exchanges; Gaming Portals; Real Estate; Textiles',
      ],
      correctIndex: 0,
      explanation:
        'NCIIPC’s six designated Critical Sectors are Power & Energy, BFSI, Telecom, Transport, Government, and Strategic & Public Enterprises.',
      incorrectOptionExplanations: {
        1: 'Consumer social media, retail e-commerce, film, and hospitality are not among NCIIPC’s six Critical Sectors.',
        2: 'These sectors do not constitute India’s notified CII sectors under NCIIPC.',
        3: 'Crypto exchanges, gaming, real estate, and textiles are not designated Critical Sectors under NCIIPC.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sec-cyber-5',
      topicId: 'sec-cybersecurity-architecture',
      subjectId: 'internal-security',
      question:
        'Why has India historically refrained from acceding to the Council of Europe’s Budapest Convention on Cybercrime?',
      options: [
        'India lacks any domestic legislation criminalizing computer hacking or identity theft.',
        'India objects to provisions permitting cross-border law enforcement access to stored computer data without host-state consent (Article 32(b)) and non-participation in drafting the treaty.',
        'The Budapest Convention prohibits signatories from establishing national CERTs.',
        'India’s Constitution bars all Mutual Legal Assistance Treaties in criminal matters.',
      ],
      correctIndex: 1,
      explanation:
        'India’s reservations stem from sovereignty concerns over Article 32(b) (trans-border access to stored data without mutual assistance/consent) and the fact that the treaty was drafted primarily by Western nations without developing-country participation.',
      incorrectOptionExplanations: {
        0: 'India has comprehensive domestic cybercrime provisions under the IT Act, 2000 and BNS, 2023.',
        2: 'The Budapest Convention encourages 24×7 points of contact and does not prohibit national CERTs.',
        3: 'India actively enters bilateral MLATs with dozens of countries.',
      },
      difficulty: 'advanced',
      examRelevance: ['UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
