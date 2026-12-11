import type { SubjectContentBundle } from '../../types/content';

import bankHistoryRbiFunctions from './bank-history-rbi-functions';
import bankStructureRbiPsl from './bank-structure-rbi-psl';
import bankNegotiableInstruments from './bank-negotiable-instruments';
import bankTerminologyProducts from './bank-terminology-products';
import bankNpaBaselNorms from './bank-npa-basel-norms';
import bankDigitalPayments from './bank-digital-payments';
import bankAifisInsurance from './bank-aifis-insurance';
import bankImportantCommittees from './bank-important-committees';

const bankingBundle: SubjectContentBundle = {
  subjectId: 'banking-awareness',
  topics: {
    'bank-history-rbi-functions': bankHistoryRbiFunctions,
    'bank-structure-rbi-psl': bankStructureRbiPsl,
    'bank-negotiable-instruments': bankNegotiableInstruments,
    'bank-terminology-products': bankTerminologyProducts,
    'bank-npa-basel-norms': bankNpaBaselNorms,
    'bank-digital-payments': bankDigitalPayments,
    'bank-aifis-insurance': bankAifisInsurance,
    'bank-important-committees': bankImportantCommittees,
  },
};

export default bankingBundle;
