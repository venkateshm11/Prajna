import type { SubjectContentBundle } from '../../types/content';
import foreignPolicyNeighbourhood from './ir-foreign-policy-neighbourhood';
import majorPowers from './ir-major-powers';
import multilateralInstitutions from './ir-multilateral-institutions';
import regionalGroupings from './ir-regional-groupings';

const irBundle: SubjectContentBundle = {
  subjectId: 'international-relations',
  topics: {
    [foreignPolicyNeighbourhood.id]: foreignPolicyNeighbourhood,
    [majorPowers.id]: majorPowers,
    [multilateralInstitutions.id]: multilateralInstitutions,
    [regionalGroupings.id]: regionalGroupings,
  },
};

export default irBundle;
