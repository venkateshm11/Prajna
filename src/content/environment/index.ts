import type { SubjectContentBundle } from '../../types/content';
import { envEcosystemsEcology } from './env-ecosystems-ecology';
import { envBiodiversityConservation } from './env-biodiversity-conservation';
import { envPollutionEia } from './env-pollution-eia';
import { envClimateChangeConventions } from './env-climate-change-conventions';
import { envLegislationInstitutions } from './env-legislation-institutions';

const environmentBundle: SubjectContentBundle = {
  subjectId: 'environment',
  topics: {
    'env-ecosystems-ecology': envEcosystemsEcology,
    'env-biodiversity-conservation': envBiodiversityConservation,
    'env-pollution-eia': envPollutionEia,
    'env-climate-change-conventions': envClimateChangeConventions,
    'env-legislation-institutions': envLegislationInstitutions,
  },
};

export default environmentBundle;
