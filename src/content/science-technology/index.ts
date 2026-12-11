import type { SubjectContentBundle } from '../../types/content';
import { sciPhysicsEnergy } from './sci-physics-energy';
import { sciChemistryMaterials } from './sci-chemistry-materials';
import { sciBiologyHealth } from './sci-biology-health';
import { sciBiotechnologyCrispr } from './sci-biotechnology-crispr';
import { sciSpaceIsro } from './sci-space-isro';
import { sciItAiNanoEmerging } from './sci-it-ai-nano-emerging';

const scienceBundle: SubjectContentBundle = {
  subjectId: 'science-technology',
  topics: {
    'sci-physics-energy': sciPhysicsEnergy,
    'sci-chemistry-materials': sciChemistryMaterials,
    'sci-biology-health': sciBiologyHealth,
    'sci-biotechnology-crispr': sciBiotechnologyCrispr,
    'sci-space-isro': sciSpaceIsro,
    'sci-it-ai-nano-emerging': sciItAiNanoEmerging,
  },
};

export default scienceBundle;
