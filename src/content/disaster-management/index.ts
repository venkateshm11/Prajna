import type { SubjectContentBundle } from '../../types/content';
import { dmNaturalDisasters } from './dm-natural-disasters';
import { dmManmadeCbrn } from './dm-manmade-cbrn';
import { dmNdmaSendaiFramework } from './dm-ndma-sendai-framework';

const dmBundle: SubjectContentBundle = {
  subjectId: 'disaster-management',
  topics: {
    'dm-natural-disasters': dmNaturalDisasters,
    'dm-manmade-cbrn': dmManmadeCbrn,
    'dm-ndma-sendai-framework': dmNdmaSendaiFramework,
  },
};

export default dmBundle;
