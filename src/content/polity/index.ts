import type { SubjectContentBundle } from '../../types/content';
import { polHistoricalMaking } from './pol-historical-making';
import { polPreambleBasicStructure } from './pol-preamble-basic-structure';
import { polFundamentalRights } from './pol-fundamental-rights';
import { polDpspDutiesAmendment } from './pol-dpsp-duties-amendment';
import { polUnionStateExecutive } from './pol-union-state-executive';
import { polParliamentLegislative } from './pol-parliament-legislative';
import { polJudiciary } from './pol-judiciary';
import { polFederalismEmergency } from './pol-federalism-emergency';
import { polBodiesLocalElections } from './pol-bodies-local-elections';

const polityBundle: SubjectContentBundle = {
  subjectId: 'polity',
  topics: {
    'pol-historical-making': polHistoricalMaking,
    'pol-preamble-basic-structure': polPreambleBasicStructure,
    'pol-fundamental-rights': polFundamentalRights,
    'pol-dpsp-duties-amendment': polDpspDutiesAmendment,
    'pol-union-state-executive': polUnionStateExecutive,
    'pol-parliament-legislative': polParliamentLegislative,
    'pol-judiciary': polJudiciary,
    'pol-federalism-emergency': polFederalismEmergency,
    'pol-bodies-local-elections': polBodiesLocalElections,
  },
};

export default polityBundle;
