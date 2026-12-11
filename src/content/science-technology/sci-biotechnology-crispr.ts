import type { StudyTopic } from '../../types/content';

export const sciBiotechnologyCrispr: StudyTopic = {
  id: 'sci-biotechnology-crispr',
  subjectId: 'science-technology',
  unitId: 'sci-u2',
  unitTitle: 'Frontier Technologies',
  chapterId: 'sci-c4',
  chapterTitle: 'Biotechnology, Recombinant DNA & CRISPR-Cas9',
  title: 'Biotechnology: Recombinant DNA, CRISPR-Cas9, Stem Cells & Biosafety Governance',
  description:
    'Exhaustive textbook study of molecular genetic engineering tools (restriction endonucleases, plasmids, PCR, RT-PCR), CRISPR-Cas9 & base/prime editing mechanisms, stem cells & cloning, CAR-T therapy, GM & SDN-1/2/3 crops, BioE3 policy, and GEAC biosafety regulation under EPA 1986.',
  syllabusMapping: ['upsc-gs3-sci-biotech'],
  examTags: ['UPSC Prelims', 'UPSC Mains GS III'],
  difficulty: 'intermediate',
  estimatedMinutes: 38,
  contentVersion: '2.0.0',
  lastReviewed: '2026-12-11',
  isMasterTopic: true,
  crossSubjectConnections: [
    {
      subjectId: 'environment',
      rationale:
        'GEAC approval under the Environment (Protection) Act 1986, Nagoya ABS compliance under Biological Diversity Act 2002, and ecological gene-flow risks tie biotechnology directly to environmental law.',
    },
    {
      subjectId: 'economics',
      rationale:
        'India’s BioE3 (Biotechnology for Economy, Environment and Employment) policy, GM cotton/mustard productivity, and indigenous CAR-T affordability shape agri-industrial competitiveness.',
    },
  ],
  importantFacts: [
    'Recombinant DNA (rDNA) technology stitches donor DNA into cloning vectors (plasmids, bacteriophages) using Type II Restriction Endonucleases ("molecular scissors" recognizing palindromic sequences, e.g., EcoRI) and DNA Ligase ("molecular glue").',
    'Polymerase Chain Reaction (PCR, Kary Mullis) amplifies DNA exponentially across 3 thermal steps—Denaturation (~94–95°C), Annealing (~50–65°C), Extension (~72°C)—using thermostable Taq DNA polymerase from Thermus aquaticus.',
    'CRISPR-Cas9 derives from an adaptive prokaryotic immune defense against bacteriophages; a synthetic single guide RNA (sgRNA) directs Cas9 to cleave DNA 3 bp upstream of a Protospacer Adjacent Motif (PAM, e.g., 5′-NGG-3′).',
    'Next-generation CRISPR tools include Base Editors (convert single bases like C→T or A→G without double-strand breaks) and Prime Editing ("search-and-replace" using reverse transcriptase).',
    'In 2022, India’s MoEFCC and DBT exempted SDN-1 and SDN-2 genome-edited plants (which contain no exogenous foreign DNA) from Rules 7–11 of the 1989 GMO Rules, subject to Institutional Biosafety Committee (IBSC) verification.',
    'The Genetic Engineering Appraisal Committee (GEAC) under MoEFCC is constituted under the Manufacture, Use, Import, Export and Storage of Hazardous Microorganisms/Genetically Engineered Organisms or Cells Rules, 1989 under the Environment (Protection) Act, 1986.',
    'India’s first indigenous CAR-T cell therapy (NexCAR19, developed by IIT Bombay and Tata Memorial Centre, approved by CDSCO in 2023) targets CD19+ B-cell leukaemia/lymphoma at a fraction of imported therapy costs.',
  ],
  sections: [
    {
      id: 'bio-rdna-pcr',
      heading: '1. Core Tools of Recombinant DNA Technology & Amplification (PCR)',
      kind: 'core-concepts',
      paragraphs: [
        {
          id: 'sci-bio-p1',
          text: 'Modern genetic engineering works across taxonomic kingdoms because the genetic code (64 nucleotide triplets coding for 20 amino acids) is virtually universal. Constructing Recombinant DNA (rDNA) entails five steps: (1) Isolation of purified genomic DNA (using lysozyme/cellulase/protease/RNase and chilled ethanol precipitation), (2) Fragmentation at palindromic recognition sites using Type II Restriction Endonucleases (producing blunt or cohesive "sticky" ends) separated by Agarose Gel Electrophoresis (negatively charged DNA migrates toward the anode), (3) Ligation into a plasmid/viral vector containing an Origin of Replication (ori) and selectable antibiotic-resistance marker using DNA ligase, (4) Transformation into competent host cells (heat shock, electroporation, microinjection, or Agrobacterium tumefaciens Ti-plasmid in plants / Biolistic gene gun), and (5) Culturing in bioreactors for downstream protein purification.',
          keyPoint: true,
        },
        {
          id: 'sci-bio-p2',
          text: 'Polymerase Chain Reaction (PCR) amplifies trace DNA into billions of copies (2ⁿ after n cycles) via three thermal stages: Denaturation (~94–95°C breaks hydrogen bonds between strands), Annealing (~50–65°C binds forward/reverse oligonucleotide primers), and Extension (~72°C synthesizes complementary strands via Taq polymerase from Thermus aquaticus). For RNA viruses (like SARS-CoV-2), RT-PCR first converts viral RNA into cDNA using Reverse Transcriptase before real-time fluorescent quantitative PCR amplification.',
        },
      ],
    },
    {
      id: 'bio-crispr-mechanism',
      heading: '2. CRISPR-Cas9 Genome Editing & Next-Generation Editors',
      kind: 'process-mechanism',
      paragraphs: [
        {
          id: 'sci-bio-p3',
          text: 'Discovered as a bacterial adaptive immune archive against invading viruses and adapted into a programmable editing tool by Jennifer Doudna and Emmanuelle Charpentier (2020 Chemistry Nobel), CRISPR-Cas9 (Clustered Regularly Interspaced Short Palindromic Repeats) outperforms older protein-engineered nucleases (ZFNs and TALENs) because targeting relies solely on changing a ~20-nucleotide RNA guide rather than re-engineering a bulky protein for every gene.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'flowchart',
          id: 'crispr-steps',
          title: 'Four-Step Molecular Mechanism of CRISPR-Cas9 Genome Editing',
          steps: [
            {
              step: 1,
              title: 'Single Guide RNA (sgRNA) Targeting',
              detail: 'A synthetic ~20-nt crRNA sequence complementary to the target gene is fused with tracrRNA scaffold to form an sgRNA complexed with Cas9 protein.',
            },
            {
              step: 2,
              title: 'PAM Sequence Scanning & DNA Unwinding',
              detail: 'The Cas9–sgRNA ribonucleoprotein scans genomic DNA for a short Protospacer Adjacent Motif (5′-NGG-3′ for Streptococcus pyogenes Cas9) and unwinds the adjacent helix.',
            },
            {
              step: 3,
              title: 'Double-Strand Break (DSB) Cleavage',
              detail: 'Upon sgRNA–DNA Watson–Crick pairing, Cas9’s HNH and RuvC nuclease domains cleave both DNA strands precisely 3 base pairs upstream of the PAM.',
            },
            {
              step: 4,
              title: 'Endogenous Cellular Repair: NHEJ vs HDR',
              detail: 'Non-Homologous End Joining (NHEJ) ligates ends imperfectly, creating indels that knock out faulty genes; Homology-Directed Repair (HDR) uses a co-delivered DNA template to insert or correct exact sequences.',
            },
          ],
        },
      ],
      subtopics: [
        {
          id: 'bio-crispr-variants',
          heading: 'Beyond Double-Strand Breaks: Cas12/Cas13, Base & Prime Editing',
          paragraphs: [
            {
              id: 'sci-bio-p4',
              text: 'Conventional Cas9 double-strand breaks can trigger unintended large deletions or p53 stress. Newer variants expand precision and diagnostics:',
            },
          ],
          bulletPoints: [
            'Base Editing: Fuses a catalytically impaired Cas9 "nickase" to a deaminase enzyme to chemically convert C•G → T•A or A•T → G•C without breaking both DNA strands.',
            'Prime Editing: Pairs Cas9 nickase with Reverse Transcriptase and pegRNA to execute all 12 possible base-to-base conversions, small insertions, and deletions cleanly.',
            'Cas12a (Cpf1) & Cas13: Cas12a targets T-rich PAMs with staggered cuts; Cas13 cleaves single-stranded RNA (enabling reversible RNA knockdown and collateral cleavage diagnostics like SHERLOCK / India’s FELUDA paper-strip assay using FnCas9).',
          ],
        },
      ],
    },
    {
      id: 'bio-stemcells-cloning',
      heading: '3. Stem Cells, Somatic Cell Nuclear Transfer & Mitochondrial Replacement',
      kind: 'classification',
      paragraphs: [
        {
          id: 'sci-bio-p5',
          text: 'Stem cells possess self-renewal and differentiation potency: Totipotent (zygote/early blastomeres—can form entire organism + placenta), Pluripotent (Embryonic Stem Cells [ESCs] and Yamanaka’s Induced Pluripotent Stem Cells [iPSCs] reprogrammed from adult fibroblasts via Oct4, Sox2, Klf4, c-Myc—form all three germ layers), and Multipotent (adult Haematopoietic/Mesenchymal stem cells—lineage-restricted).',
        },
        {
          id: 'sci-bio-p6',
          text: 'Reproductive cloning via Somatic Cell Nuclear Transfer (SCNT—transferring a diploid somatic nucleus into an enucleated oocyte, e.g., Dolly the sheep or NDRI Karnal’s cloned Gir/Sahiwal cattle and Murrah buffaloes) contrasts with Therapeutic Cloning and Mitochondrial Replacement Therapy ("Three-Parent Baby": Spindle Nuclear Transfer or Pronuclear Transfer to prevent maternal transmission of fatal mtDNA diseases).',
        },
      ],
    },
    {
      id: 'bio-healthcare-apps',
      heading: '4. Medical Biotechnology: Gene Therapy, CAR-T & Recombinant Biologics',
      kind: 'examples-applications',
      paragraphs: [
        {
          id: 'sci-bio-p7',
          text: 'Biotechnology drives precision therapeutics across monogenic disorders, oncology, and biologics manufacturing:',
        },
      ],
      bulletPoints: [
        'Ex-Vivo CRISPR Therapy (Casgevy): First globally approved CRISPR medicine (2023) edits patient haematopoietic stem cells at the BCL11A erythroid enhancer to reactivate foetal haemoglobin (HbF), curing Sickle Cell Disease and transfusion-dependent Beta-Thalassemia.',
        'CAR-T Cell Therapy (NexCAR19): Patient T-cells are harvested, genetically engineered via viral vectors to express Chimeric Antigen Receptors recognizing tumour surface markers (like CD19), expanded, and re-infused to eliminate refractory blood cancers.',
        'Recombinant Biologics & Monoclonal Antibodies: Humulin (recombinant human insulin expressed in E. coli), recombinant Hepatitis B vaccine, and targeted monoclonal antibodies (mAbs) for autoimmune and oncology care.',
        'RNA Interference (RNAi) & ASOs: Double-stranded siRNA/miRNA sequences silence pathogenic mRNAs post-transcriptionally (RISC complex) to treat rare hereditary conditions.',
      ],
    },
    {
      id: 'bio-agri-sdn',
      heading: '5. Agricultural Biotechnology: Transgenic GMOs vs SDN-1/2/3 Genome Editing',
      kind: 'comparison',
      paragraphs: [
        {
          id: 'sci-bio-p8',
          text: 'Agricultural biotech distinguishes conventional transgenic Genetically Modified Organisms (introducing foreign genes across species barriers, e.g., Cry1Ac/Cry2Ab genes from Bacillus thuringiensis in Bt Cotton, or Barnase–Barstar pollination-control genes in DMH-11 GM Mustard) from precision Site-Directed Nuclease (SDN) genome editing.',
          keyPoint: true,
        },
      ],
      visuals: [
        {
          type: 'table',
          table: {
            id: 'sdn-comparison-table',
            caption: 'DBT Classification of Site-Directed Nuclease (SDN) Genome-Edited Plants in India',
            headers: ['Category', 'Molecular Edit Mechanism', 'Foreign DNA Present in Final Crop?', 'Indian Regulatory Pathway (2022 Guidelines)'],
            rows: [
              [
                'SDN-1',
                'NHEJ repair creates small indels/knockouts without donor template',
                'No (exogenous Cas9/gRNA cassette segregated out via breeding)',
                'Exempted from Rules 7–11 of EPA 1989 GMO Rules; verified by IBSC & DBT',
              ],
              [
                'SDN-2',
                'HDR repair uses a short homologous template to introduce specific point mutation',
                'No (zero foreign transgene retained in final variety)',
                'Exempted from Rules 7–11 of EPA 1989 GMO Rules upon IBSC confirmation of zero exogenous DNA',
              ],
              [
                'SDN-3',
                'HDR inserts larger foreign gene cassette or cisgene/transgene',
                'Yes (contains inserted exogenous DNA sequence)',
                'Treated on par with conventional GMOs; requires full GEAC biosafety & environmental release appraisal',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'bio-india-ecosystem',
      heading: '6. India’s Biotech Ecosystem: DBT, GEAC, BIRAC & BioE3 Policy',
      kind: 'provisions-institutions',
      paragraphs: [
        {
          id: 'sci-bio-p9',
          text: 'Under the Environment (Protection) Act, 1986 (1989 Rules), biosafety operates through six competent committees: RDAC (Recombinant DNA Advisory Committee—policy), IBSC (Institutional Biosafety Committee—lab containment), RCGM (Review Committee on Genetic Manipulation under DBT—pre-clinical/confined field trials), GEAC (Genetic Engineering Appraisal Committee under MoEFCC—apex approval for large-scale use and environmental release), SBCC (State Biotech Coordination Committee), and DLC (District Level Committee).',
        },
        {
          id: 'sci-bio-p10',
          text: 'In 2024, the Union Cabinet approved the BioE3 (Biotechnology for Economy, Environment and Employment) Policy anchored by DBT to scale biomanufacturing across bio-based chemicals, smart proteins, precision biotherapeutics, climate-resilient agriculture, carbon capture, and marine/space biotech, complementing GenomeIndia (sequencing 10,000+ diverse Indian reference genomes) and BIRAC’s startup incubation network.',
        },
      ],
    },
    {
      id: 'bio-challenges-ethics',
      heading: '7. Biosafety, Ethical Boundaries & Patent Debates',
      kind: 'limitations-challenges',
      paragraphs: [
        {
          id: 'sci-bio-p11',
          text: 'Frontier biotechnology raises acute ethical and regulatory challenges: (1) Off-target edits and chromosomal rearrangements in therapeutic CRISPR; (2) Heritable Human Germline Editing (editing embryos/gametes, globally subject to strict moratoriums following the 2018 He Jiankui controversy); (3) Gene Drives capable of rapidly spreading traits through wild mosquito/pest populations with irreversible ecosystem risks; (4) Prohibitive therapy pricing (e.g., >USD 2 million for imported gene therapies vs India’s indigenous low-cost NexCAR19 model); and (5) Herbicide-tolerant GM crop debates around biodiversity, pollinator safety, and farmer seed sovereignty.',
        },
      ],
    },
    {
      id: 'bio-summary',
      heading: '8. High-Yield Revision Summary',
      kind: 'revision-summary',
      paragraphs: [
        {
          id: 'sci-bio-p12',
          text: 'Key biotechnology facts and regulatory distinctions for quick revision:',
        },
      ],
      bulletPoints: [
        'rDNA Tools: Restriction enzymes (scissors) + DNA ligase (glue) + Plasmid vector (ori + selectable marker); PCR = Denaturation (95°C) → Annealing (55°C) → Extension (72°C, Taq polymerase).',
        'CRISPR-Cas9: Bacterial phage-immune origin; sgRNA + PAM (5′-NGG-3′) → DSB → NHEJ (gene knockout) or HDR (precise insertion). Base/Prime editors avoid DSBs.',
        'SDN-1 & SDN-2 plants (no foreign DNA) are exempted from stringent GMO Rules 7–11 in India (2022); SDN-3 and transgenic Bt/DMH-11 require GEAC approval under EPA 1986.',
        'Yamanaka iPSCs reprogram adult cells to pluripotency; Mitochondrial Replacement prevents maternal mtDNA diseases.',
        'NexCAR19 = India’s indigenous CAR-T therapy; BioE3 Policy (2024) = biomanufacturing & circular bioeconomy push.',
      ],
    },
  ],
  references: [
    {
      id: 'ref-sci-bio-ncert',
      title: 'Biology (Class XII)',
      institution: 'National Council of Educational Research and Training (NCERT)',
      chapterOrDocument: 'Chapters 9 & 10: Biotechnology — Principles and Processes; Biotechnology and its Applications',
      url: 'https://ncert.nic.in/textbook.php',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sci-bio-dbt',
      title: 'Guidelines for Safety Assessment of Genome Edited Plants (2022) & BioE3 Policy (2024)',
      institution: 'Department of Biotechnology (DBT), Ministry of Science & Technology, Government of India',
      chapterOrDocument: 'SDN-1, SDN-2 & SDN-3 Classification Framework & Biomanufacturing Policy',
      url: 'https://dbtindia.gov.in/',
      lastVerified: '2026-12-11',
    },
    {
      id: 'ref-sci-bio-geac',
      title: 'Rules for Manufacture, Use, Import, Export and Storage of Hazardous Microorganisms / Genetically Engineered Organisms or Cells, 1989',
      institution: 'Ministry of Environment, Forest and Climate Change (MoEFCC)',
      chapterOrDocument: 'GEAC & RCGM Statutory Biosafety Mandate under EPA 1986',
      url: 'https://moef.gov.in/',
      lastVerified: '2026-12-11',
    },
  ],
  mcqs: [
    {
      id: 'mcq-sci-bio-1',
      topicId: 'sci-biotechnology-crispr',
      subjectId: 'science-technology',
      question:
        'In the CRISPR-Cas9 genome editing system, what is the specific functional role of the guide RNA (gRNA)?',
      options: [
        'It provides energy (ATP) required to unwind the cell membrane.',
        'It directs the Cas9 endonuclease to a complementary target sequence in the genome.',
        'It permanently replaces DNA ligase inside the nucleus.',
        'It converts somatic cells directly into embryonic stem cells.',
      ],
      correctIndex: 1,
      explanation:
        'The guide RNA pairs with the complementary target DNA sequence adjacent to a PAM motif, guiding the Cas9 enzyme ("molecular scissors") to cleave at the exact intended locus.',
      incorrectOptionExplanations: {
        0: 'Cas9 scans and cleaves DNA without using ATP for membrane transport.',
        2: 'DNA repair after cleavage relies on cellular NHEJ or HDR ligases/machinery, not gRNA replacing ligase.',
        3: 'Reprogramming somatic cells to iPSCs uses transcription factors (Oct4, Sox2, Klf4, c-Myc), not gRNA.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-bio-2',
      topicId: 'sci-biotechnology-crispr',
      subjectId: 'science-technology',
      question:
        'Which enzyme used in Polymerase Chain Reaction (PCR) withstands repeated ~94–95°C denaturation cycles without losing catalytic activity?',
      options: ['DNA Ligase', 'Restriction EcoRI', 'Taq DNA Polymerase', 'Reverse Transcriptase'],
      correctIndex: 2,
      explanation:
        'Taq polymerase, isolated from the thermophilic bacterium Thermus aquaticus (from hot springs), remains catalytically active at high denaturation temperatures (~94–95°C) required to separate double-stranded DNA.',
      incorrectOptionExplanations: {
        0: 'DNA ligase joins DNA nicks at moderate temperatures and denatures at 95°C.',
        1: 'EcoRI is a restriction endonuclease active around 37°C, not thermostable for PCR cycling.',
        3: 'Reverse transcriptase converts RNA to cDNA prior to cycling and is heat-inactivated at 95°C.',
      },
      difficulty: 'foundation',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-bio-3',
      topicId: 'sci-biotechnology-crispr',
      subjectId: 'science-technology',
      question:
        'Under India’s regulatory framework, which body appraises proposals for environmental release of Genetically Modified (GM) crops?',
      options: [
        'Indian Council of Agricultural Research (ICAR)',
        'Genetic Engineering Appraisal Committee (GEAC)',
        'Food Safety and Standards Authority of India (FSSAI)',
        'National Biodiversity Authority (NBA)',
      ],
      correctIndex: 1,
      explanation:
        'Constituted under the 1989 Rules of the Environment (Protection) Act, 1986 under MoEFCC, the GEAC is the apex statutory committee for approving large-scale use and environmental release of hazardous microorganisms and GMOs.',
      incorrectOptionExplanations: {
        0: 'ICAR conducts agricultural research and agronomic trials but does not grant statutory environmental release clearance.',
        2: 'FSSAI regulates food safety and labelling of GM-derived foods, not environmental release of crops.',
        3: 'NBA regulates Access and Benefit Sharing under the Biological Diversity Act, 2002.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-bio-4',
      topicId: 'sci-biotechnology-crispr',
      subjectId: 'science-technology',
      question:
        'How does SDN-1/SDN-2 genome editing in plants differ fundamentally from conventional transgenic GMO technology (SDN-3)?',
      options: [
        'SDN-1/SDN-2 always inserts multiple bacterial antibiotic-resistance genes.',
        'SDN-1/SDN-2 achieves targeted edits using the plant’s own repair machinery without retaining foreign DNA in the final crop.',
        'SDN-1/SDN-2 edits only chloroplast RNA, never nuclear DNA.',
        'SDN-1/SDN-2 can only be applied to animals.',
      ],
      correctIndex: 1,
      explanation:
        'Site-Directed Nuclease (SDN)-1 and SDN-2 introduce precise point mutations or small indels without integrating exogenous foreign transgenes into the final product, unlike transgenic GMOs (SDN-3).',
      incorrectOptionExplanations: {
        0: 'SDN-1/SDN-2 crops contain zero foreign antibiotic-resistance or bacterial transgenes in the final released variety.',
        2: 'SDN-1/SDN-2 targets nuclear genomic DNA.',
        3: 'DBT’s 2022 SDN-1/SDN-2 exemption guidelines specifically apply to genome-edited plants.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims', 'UPSC Mains GS III'],
      sourceLabel: 'Original Practice Question',
    },
    {
      id: 'mcq-sci-bio-5',
      topicId: 'sci-biotechnology-crispr',
      subjectId: 'science-technology',
      question:
        'What is the core principle behind Mitochondrial Replacement Therapy (often termed "Three-Parent IVF")?',
      options: [
        'Combining nuclear DNA from three different biological fathers into one embryo',
        'Transferring the nuclear DNA from an affected mother’s egg/zygote into a donor egg containing healthy mitochondria from which the donor nucleus has been removed',
        'Deleting all mitochondria from human somatic stem cells using EcoRI',
        'Replacing nuclear chromosomes with bacterial plasmids',
      ],
      correctIndex: 1,
      explanation:
        'Since mitochondrial DNA (mtDNA) is inherited exclusively from the mother, replacing defective maternal mitochondria with healthy donor cytoplasm (via Spindle or Pronuclear Transfer) prevents transmission of fatal mitochondrial disorders while preserving both parents’ nuclear genome.',
      incorrectOptionExplanations: {
        0: 'The embryo inherits nuclear DNA strictly from two parents (one mother, one father) and only mtDNA (~37 genes) from the female mitochondrial donor.',
        2: 'Human cells cannot survive without mitochondria for aerobic ATP synthesis.',
        3: 'Nuclear chromosomes remain intact and are never replaced by bacterial plasmids.',
      },
      difficulty: 'intermediate',
      examRelevance: ['UPSC Prelims'],
      sourceLabel: 'Original Practice Question',
    },
  ],
};
