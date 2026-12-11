import type { SubjectContentBundle } from '../../types/content';
import transparencyRtiEgov from './gov-transparency-rti-egov';
import accountabilityCivilServices from './gov-accountability-civil-services';
import policiesDeliveryShgs from './gov-policies-delivery-shgs';

const governanceBundle: SubjectContentBundle = {
  subjectId: 'governance',
  topics: {
    [transparencyRtiEgov.id]: transparencyRtiEgov,
    [accountabilityCivilServices.id]: accountabilityCivilServices,
    [policiesDeliveryShgs.id]: policiesDeliveryShgs,
  },
};

export default governanceBundle;
