import type { StudyTopic } from '../../types/content';

export const sciBiologyHealth: StudyTopic = {
  id: 'sci-biology-health',
  subjectId: 'science-technology',
  unitId: 'sci-u1',
  unitTitle: 'Fundamental Sciences & Health',
  chapterId: 'sci-c3',
  chapterTitle: 'Biology, Genetics, Immunity & Public Health',
  title: 'Cell Biology, Genetics, Human Immunity, Vaccines & Public Health Challenges',
  description:
    'Comprehensive textbook notes on prokaryotic vs eukaryotic cells, organelles, DNA/RNA central dogma, Mendelian & chromosomal inheritance, innate vs adaptive immunity (B-cells, T-cells, antibodies), vaccine platforms (mRNA, viral vector, subunit, live-attenuated), antimicrobial resistance (AMR), and India’s public health initiatives.',
  syllabusMapping: ['upsc-pre-sci-space'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III'],
  difficulty: 'foundation',
  estimatedMinutes: 38,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'environment',
      rationale:
        'Zoonotic spillovers, antimicrobial resistance (AMR) effluents from pharma/poultry, and One Health integration link human immunology directly with wildlife ecology.',
    },
    {
      subjectId: 'indian-society',
      rationale:
        'Malnutrition, sickle-cell anaemia prevalence in tribal belts, maternal-child immunization (Mission Indradhanush), and non-communicable disease burdens shape social development.',
    },
  ],
  importantFacts: [
    'Mitochondria and plant Chloroplasts are semi-autonomous double-membrane organelles possessing their own circular DNA and 70S ribosomes (reflecting endosymbiotic origin); Mitochondrial DNA (mtDNA) is inherited strictly maternally.',
    'The Central Dogma of Molecular Biology (Francis Crick) flows from DNA → (Transcription) → mRNA → (Translation at ribosomes) → Protein, while retroviruses (like HIV) use Reverse Transcriptase to synthesize DNA from an RNA template.',
    'Plant cells differ from animal cells by having a rigid cellulose cell wall, plastids (chloroplasts), and a large central vacuole, while lacking centrioles in higher plants.',
    'Adaptive immunity relies on B-lymphocytes (humoral immunity secreting antibodies/immunoglobulins—IgG, IgM, IgA, IgE, IgD) and T-lymphocytes (cell-mediated immunity via CD4+ Helper and CD8+ Cytotoxic T-cells).',
    'mRNA vaccines (2023 Medicine Nobel—Katalin Karikó & Drew Weissman using N¹-methylpseudouridine modification) instruct host ribosomes to transiently translate viral antigen without entering the cell nucleus or integrating into host DNA.',
    'India’s National Sickle Cell Anaemia Elimination Mission (2023) targets eliminating sickle cell disease by 2047, while the National TB Elimination Programme targets TB elimination by 2025 (ahead of the global 2030 SDG target).',
  ],
  sections: [
    {
      id: 'bio-cell-organelles',
      heading: '1. Cellular Architecture: Prokaryotes vs Eukaryotes & Organelles',
      kind: 'classification',
      paragraphs: [
        {
          id: 'bioh-p1',
          text: 'All living organisms comprise cells (Schleiden & Schwann’s Cell Theory; Virchow’s Omnis cellula-e-cellula). Prokaryotes (Bacteria, Archaea) lack a membrane-bound nucleus (DNA resides in a nucleoid region plus circular plasmids) and membrane-bound organelles, carrying smaller 70S ribosomes. Eukaryotes (Protists, Fungi, Plants, Animals) possess a nuclear envelope, membrane-bound organelles, and 80S cytoplasmic ribosomes.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'cell-organelles-table',
            caption: 'Key Eukaryotic Cell Organelles and Specialized Functions',
            headers: ['Organelle', 'Membrane & Genetic Feature', 'Primary Physiological Function'],
            rows: [
              ['Nucleus', 'Double membrane with nuclear pores', 'Houses linear chromosomal DNA, nucleolus (rRNA synthesis), and transcription control'],
              ['Mitochondria', 'Double membrane; own circular DNA + 70S ribosomes', 'Aerobic cellular respiration (Krebs cycle + oxidative phosphorylation → ATP); maternal inheritance'],
              ['Chloroplast (Plants/Algae)', 'Double membrane + thylakoid stacks; own circular DNA', 'Photosynthesis (light reactions in thylakoids, Calvin cycle in stroma)'],
              ['Endoplasmic Reticulum (ER)', 'Single continuous membrane network', 'Rough ER (ribosome-studded protein synthesis); Smooth ER (lipid/steroid synthesis & drug detoxification)'],
              ['Golgi Apparatus', 'Cis–trans stacked cisternae', 'Modification (glycosylation), sorting, and vesicular packaging of proteins/lipids'],
              ['Lysosomes', 'Single membrane (acidic ~pH 4.5–5)', 'Hydrolytic enzymes digest worn-out organelles (autophagy) and pathogens ("suicidal bags")'],
            ],
          },
        },
      ],
    },
    {
      id: 'bio-genetics-dogma',
      heading: '2. Nucleic Acids, Central Dogma & Genetic Disorders',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'bioh-p2',
          text: 'DNA (Deoxyribonucleic Acid) is a double-stranded antiparallel helix of nucleotides (deoxyribose sugar + phosphate + nitrogenous bases: Purines Adenine/Guanine pairing with Pyrimidines Thymine/Cytosine via A=T and G≡C hydrogen bonds). RNA replaces deoxyribose with ribose (2′-OH group makes RNA less chemically stable) and replaces Thymine with Uracil (U).',
        },
        {
          id: 'bioh-p3',
          text: 'Cell division splits into Mitosis (equational division producing two genetically identical diploid 2n daughter cells for growth and repair) and Meiosis (reductional division in gonads yielding four genetically diverse haploid n gametes via crossing over/recombination).',
        },
      ],
      bulletPoints: [
        'Autosomal Recessive Disorders: Sickle Cell Anaemia (single point mutation GAG → GUG substituting Valine for Glutamic acid at 6th position of β-globin chain, causing RBC sickling under low oxygen) and Beta-Thalassemia (reduced globin chain synthesis).',
        'X-Linked Recessive Disorders: Haemophilia A/B (clotting factor VIII/IX deficiency) and Red-Green Colour Blindness—far more common in males (XY) than carrier females (XX).',
        'Chromosomal Aneuploidies: Down Syndrome (Trisomy 21), Klinefelter Syndrome (47, XXY), Turner Syndrome (45, XO).',
      ],
    },
    {
      id: 'bio-immunity',
      heading: '3. Human Immune System: Innate vs Adaptive & Antibodies',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'bioh-p4',
          text: 'Immunity comprises two coordinated defence tiers. Innate Immunity (non-specific, present from birth, zero memory) uses physical barriers (skin, mucosal cilia), physiological barriers (stomach HCl, tear lysozyme), cellular barriers (neutrophils, monocytes/macrophages, Natural Killer [NK] cells), and cytokine barriers (Interferons secreted by virus-infected cells protecting neighbouring cells).',
          keyPoint: true,
        },
        {
          id: 'bioh-p5',
          text: 'Acquired (Adaptive) Immunity is pathogen-specific and builds Immunological Memory—producing a slow low-intensity Primary Response on first encounter and a rapid high-intensity Secondary (Anamnestic) Response upon re-exposure. Active immunity arises when the host produces its own antibodies (infection or vaccination), whereas Passive immunity transfers ready-made antibodies (maternal IgG across placenta, colostrum IgA, or anti-venom/rabies immunoglobulin) for immediate short-lived protection.',
        },
      ],
      bulletPoints: [
        'IgG (~75–80% serum antibodies): Long-term systemic protection; the ONLY antibody class crossing the human placenta to protect newborns.',
        'IgA: Secreted in mucosal fluids (saliva, tears, respiratory/gut mucus, and breast-milk colostrum).',
        'IgM: First pentameric antibody produced during acute primary infection.',
        'IgE: Mediates allergic hypersensitivity reactions (triggers mast-cell histamine release) and anti-helminth defence.',
      ],
    },
    {
      id: 'bio-vaccines',
      heading: '4. Vaccine Platforms & Immunological Mechanisms',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'bioh-p6',
          text: 'Modern vaccinology spans traditional whole-pathogen preparations to programmable nucleic-acid platforms, each balancing immunogenicity, cold-chain logistics, and safety in immunocompromised individuals:',
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'vaccine-platforms-table',
            caption: 'Comparison of Major Human Vaccine Platforms',
            headers: ['Platform', 'Biological Mechanism', 'Indian / Global Examples', 'Key Pros & Cons'],
            rows: [
              [
                'Live-Attenuated',
                'Weakened live pathogen replicates mildly without causing full disease',
                'BCG, Oral Polio (OPV), MMR, Rotavac',
                'Strong lifelong cellular + humoral immunity; unsafe in severely immunocompromised patients',
              ],
              [
                'Inactivated / Killed',
                'Heat/chemically killed whole pathogen cannot replicate',
                'Covaxin (BBV152), IPV (Salk Polio), Rabies',
                'Safe across groups, stable; requires adjuvants & booster doses',
              ],
              [
                'Viral Vector',
                'Harmless engineered adenovirus delivers antigen DNA to host cells',
                'Covishield (ChAdOx1), iNCOVACC (intranasal)',
                'Triggers strong T-cell & antibody responses; pre-existing vector immunity can reduce efficacy',
              ],
              [
                'Protein Subunit / VLP',
                'Purified recombinant viral protein antigen or Virus-Like Particle',
                'Cervavac (indigenous HPV), Hepatitis B, Corbevax',
                'Very high safety profile; needs adjuvants (alum/CpG) for durable immunity',
              ],
              [
                'mRNA / Plasmid DNA',
                'Lipid-nanoparticle mRNA (cytoplasm) or plasmid DNA (nucleus) encodes antigen in situ',
                'GEMCOVAC-19 (self-amplifying mRNA), ZyCoV-D (world’s 1st DNA vaccine)',
                'Rapid design against variants, zero live virus; mRNA often needs sub-zero cold chain (though lyophilized variants improve stability)',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'bio-pathogens-amr',
      heading: '5. Infectious Pathogens, Zoonoses & Antimicrobial Resistance (AMR)',
      kind: 'detailed-explanation',
      paragraphs: [
        {
          id: 'bioh-p7',
          text: 'Distinct pathogen biology dictates therapy: Bacteria (prokaryotes with peptidoglycan cell walls—treatable with antibiotics targeting cell wall synthesis or 70S ribosomes, e.g., Tuberculosis [Mycobacterium tuberculosis], Cholera, Typhoid); Viruses (acellular obligate intracellular parasites with DNA or RNA genomes—unaffected by antibiotics; managed via antivirals and vaccines, e.g., Dengue, Nipah, HIV, Influenza); Protozoa (eukaryotes—Malaria [Plasmodium via female Anopheles], Kala-azar [Leishmania]); and Fungi/Helminths.',
        },
        {
          id: 'bioh-p8',
          text: 'Antimicrobial Resistance (AMR) is a silent global pandemic driven by antibiotic overuse/self-medication in humans, routine growth-promotion use in poultry/livestock (e.g., Colistin misuse, banned in Indian food-producing animals in 2019), and untreated pharmaceutical wastewater effluents. WHO’s "AWaRe" classification (Access, Watch, Reserve) guides stewardship, while India enforces the Red Line Campaign on prescription antibiotics and NAP-AMR under a One Health framework.',
          keyPoint: true,
        },
      ],
    },
    {
      id: 'bio-public-health',
      heading: '6. Public Health Challenges & India’s Flagship Programmes',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'bioh-p9',
          text: 'India confronts a Dual Disease Burden: persistent infectious/nutritional challenges alongside surging Non-Communicable Diseases (NCDs—cardiovascular disease, diabetes, hypertension, cancers) and neglected tropical conditions:',
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'one-health-amr-cycle',
          title: 'The One Health Triad & Disease/AMR Transmission Loop',
          steps: [
            {
              step: 1,
              title: 'Animal & Livestock Reservoir',
              detail: 'Habitat encroachment triggers zoonotic spillovers (Nipah, avian flu), while non-therapeutic antibiotic feed selects resistant bacteria.',
            },
            {
              step: 2,
              title: 'Environmental Spillover',
              detail: 'Pharma/hospital/farm effluents discharge active antimicrobials and resistance genes (plasmids) into rivers and agricultural soils.',
            },
            {
              step: 3,
              title: 'Human Amplification',
              detail: 'Over-the-counter antibiotic misuse and poor IPC in clinics amplify multi-drug resistant pathogens (MDR-TB, XDR bacteria).',
            },
            {
              step: 4,
              title: 'Integrated One Health Surveillance',
              detail: 'Coordinated ICMR–ICAR–MoEFCC surveillance, wastewater genomics, Red Line stewardship, and National One Health Mission break transmission.',
            },
          ],
        },
      ],
      bulletPoints: [
        'Mission Indradhanush / Universal Immunization Programme (UIP): Protects children and pregnant women against 12 vaccine-preventable diseases (including BCG, Pentavalent, OPV/fIPV, Rotavirus, PCV, Measles-Rubella, JE in endemic districts).',
        'National TB Elimination Programme (NTEP): Deploys rapid molecular CBNAAT/Truenat diagnostics, BPaL/bedaquiline regimens for MDR-TB, and Nikshay Poshan Yojana nutritional support.',
        'Neglected Tropical Diseases (NTDs) Progress: India eliminated Guinea worm, Yaws, and Maternal-Neonatal Tetanus, and targets elimination of Kala-azar (visceral leishmaniasis) and Lymphatic Filariasis.',
        'Food Fortification & Trans-Fat Elimination: FSSAI capped industrial trans-fatty acids at ≤2% (2022) to curb coronary heart disease, and promotes micronutrient fortification (iron, folic acid, vitamin B12 in rice; iodine + iron in double-fortified salt).',
      ],
    },
    {
      id: 'bio-challenges',
      heading: '7. Health System & Biomedical R&D Challenges',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'bioh-p10',
          text: 'Structural challenges include low public health expenditure relative to GDP (~1.8–2% vs National Health Policy 2017 target of 2.5%), high out-of-pocket expenditure, rising antimicrobial resistance, Active Pharmaceutical Ingredient (API) import dependence (mitigated via PLI schemes for bulk drugs), and low clinical trial / basic biomedical R&D investment outside vaccine manufacturing.',
        },
      ],
    },
    {
      id: 'bio-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'bioh-p11',
          text: 'Core biology and immunology takeaways for Prelims and GS III:',
        },
      ],
      bulletPoints: [
        'Prokaryotes = 70S ribosomes, no nuclear membrane; Mitochondria & Chloroplasts = double membrane, circular DNA, 70S ribosomes (mtDNA maternally inherited).',
        'Central Dogma: DNA → mRNA → Protein; Retroviruses use Reverse Transcriptase (RNA → DNA).',
        'Antibodies: IgG (most abundant, crosses placenta); IgA (colostrum/mucosa); IgM (first responder); IgE (allergies/parasites).',
        'Antibiotics work ONLY on bacteria (never viruses); AMR requires One Health + WHO AWaRe stewardship.',
        'ZyCoV-D = plasmid DNA vaccine; Covaxin = inactivated; Covishield = adenoviral vector; Cervavac = indigenous VLP HPV vaccine.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-bioh-ncert',
      title: 'Biology (Class XI & XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Cell: The Unit of Life; Molecular Basis of Inheritance; Human Health and Disease',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bioh-icmr',
      title: 'National Action Plan on Antimicrobial Resistance & One Health Initiatives',
      institution: 'Indian Council of Medical Research (ICMR) / Ministry of Health & Family Welfare',
      chapterOrDocument: 'AMR Surveillance Network & UIP / NTEP / Sickle Cell Mission Guidelines',
      url: 'https://www.icmr.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-bioh-who',
      title: 'Immunization, Vaccines & WHO AWaRe Antibiotic Categorization',
      institution: 'World Health Organization (WHO)',
      chapterOrDocument: 'Vaccine Platforms & Global Antimicrobial Resistance Surveillance',
      url: 'https://www.who.int/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-sci-bioh-1',
      topicId: 'sci-biology-health',
      subjectId: 'science-technology',
      question:
        'Which human immunoglobulin (antibody) class is capable of crossing the placental barrier from mother to foetus to confer passive immunity?',
      options: ['IgA', 'IgE', 'IgG', 'IgM'],
      correctIndex: 2,
      explanation:
        'IgG is the only monomeric immunoglobulin class transported across the human placenta (via FcRn receptors), providing passive systemic immunity during the first months of infancy. IgA is transferred externally via breast milk (colostrum).',
      incorrectOptionExplanations: {
        0: 'IgA is transferred postnatally via breast milk (colostrum) and protects mucosal surfaces, not across the placenta.',
        1: 'IgE mediates allergic reactions and anti-parasitic immunity; it does not cross the placenta.',
        3: 'IgM is a large pentamer (~900 kDa) that cannot cross the placenta; elevated foetal IgM indicates in-utero infection.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-bioh-2',
      topicId: 'sci-biology-health',
      subjectId: 'science-technology',
      question:
        'Which cellular organelles in eukaryotic plant cells possess their own circular DNA and 70S ribosomes, enabling semi-autonomous protein synthesis?',
      options: [
        'Golgi apparatus and Lysosomes',
        'Mitochondria and Chloroplasts',
        'Smooth Endoplasmic Reticulum and Peroxisomes',
        'Vacuoles and Centrosomes',
      ],
      correctIndex: 1,
      explanation:
        'Under the Endosymbiotic Theory, both mitochondria and chloroplasts evolved from ancestral prokaryotes and retain circular DNA alongside prokaryote-like 70S ribosomes.',
      incorrectOptionExplanations: {
        0: 'Golgi and lysosomes lack nucleic acids and ribosomes.',
        2: 'Smooth ER and peroxisomes lack DNA and ribosomes.',
        3: 'Vacuoles store water/solutes; centrosomes organize microtubules without DNA.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-bioh-3',
      topicId: 'sci-biology-health',
      subjectId: 'science-technology',
      question:
        'How does an mRNA vaccine elicit an immune response against a viral pathogen?',
      options: [
        'It injects live replicating virus directly into the lymph nodes.',
        'It delivers synthetic messenger RNA encoding a harmless viral antigen (such as spike protein) into host cell cytoplasm so host ribosomes translate it to trigger B- and T-cell immunity.',
        'It permanently integrates viral genes into human nuclear chromosomes.',
        'It supplies pre-formed animal antibodies that neutralize bacteria.',
      ],
      correctIndex: 1,
      explanation:
        'Lipid-nanoparticle-encapsulated mRNA enters the cytoplasm (never the nucleus), where ribosomes translate the viral protein briefly before the mRNA degrades; the immune system mounts memory B- and T-cell responses against that antigen.',
      incorrectOptionExplanations: {
        0: 'mRNA vaccines contain zero live virus and cannot cause the disease.',
        2: 'mRNA operates strictly in the cytoplasm without reverse-transcription or chromosomal integration.',
        3: 'Supplying pre-formed antibodies is passive serum therapy, not active mRNA vaccination.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-bioh-4',
      topicId: 'sci-biology-health',
      subjectId: 'science-technology',
      question:
        'In molecular biology, why do retroviruses such as HIV require the enzyme Reverse Transcriptase?',
      options: [
        'To translate proteins without ribosomes',
        'To synthesize complementary DNA (cDNA) from their viral RNA genome inside the host cell',
        'To cleave bacterial cell walls',
        'To transport oxygen across haemoglobin chains',
      ],
      correctIndex: 1,
      explanation:
        'Retroviruses carry an RNA genome and use Reverse Transcriptase (RNA-dependent DNA polymerase) to reverse the normal Central Dogma (RNA → DNA) before integrating proviral DNA into the host genome.',
      incorrectOptionExplanations: {
        0: 'Viruses still rely entirely on host cell ribosomes to translate mRNA into proteins.',
        2: 'Lysozyme, not reverse transcriptase, cleaves bacterial peptidoglycan walls.',
        3: 'Haemoglobin transports oxygen without enzymatic transcription.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-bioh-5',
      topicId: 'sci-biology-health',
      subjectId: 'science-technology',
      question:
        'Consider the following statements regarding Antimicrobial Resistance (AMR):\n1. Antibiotics are ineffective against viral infections such as dengue and seasonal influenza.\n2. Non-therapeutic use of antibiotics as growth promoters in poultry and livestock accelerates AMR transfer to humans.\n3. WHO’s "AWaRe" framework classifies antibiotics into Access, Watch, and Reserve groups.\nWhich of the statements given above are correct?',
      options: ['1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'],
      correctIndex: 3,
      explanation:
        'All three statements are accurate: antibiotics target bacterial structures (cell walls, 70S ribosomes) absent in viruses; agricultural overuse selects resistant strains entering food chains/waterways; and WHO’s AWaRe tool categorizes antibiotics into Access, Watch, and Reserve tiers.',
      incorrectOptionExplanations: {
        0: 'Statement 3 is also correct under WHO antimicrobial stewardship.',
        1: 'Statement 1 is also scientifically correct.',
        2: 'Statement 2 is a well-established One Health driver of AMR.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
