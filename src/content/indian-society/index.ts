import type { SubjectContentBundle } from '../../types/content';
import diversitySocialStructure from './soc-diversity-social-structure';
import demographicsUrbanization from './soc-demographics-urbanization';
import womenChildrenEmpowerment from './soc-women-children-empowerment';
import povertyGlobalizationJustice from './soc-poverty-globalization-justice';

const indianSocietyBundle: SubjectContentBundle = {
  subjectId: 'indian-society',
  topics: {
    [diversitySocialStructure.id]: diversitySocialStructure,
    [demographicsUrbanization.id]: demographicsUrbanization,
    [womenChildrenEmpowerment.id]: womenChildrenEmpowerment,
    [povertyGlobalizationJustice.id]: povertyGlobalizationJustice,
  },
};

export default indianSocietyBundle;
