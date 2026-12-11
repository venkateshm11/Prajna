import type { SubjectContentBundle } from '../../types/content';
import { mgmtPrinciplesFunctions } from './mgmt-principles-functions';
import { mgmtOrgStructureChange } from './mgmt-org-structure-change';
import { mgmtMotivationLeadership } from './mgmt-motivation-leadership';
import { mgmtObCommunication } from './mgmt-ob-communication';
import { mgmtHrmDevelopment } from './mgmt-hrm-development';
import { mgmtCorporateGovEthics } from './mgmt-corporate-gov-ethics';

const managementBundle: SubjectContentBundle = {
  subjectId: 'management',
  topics: {
    [mgmtPrinciplesFunctions.id]: mgmtPrinciplesFunctions,
    [mgmtOrgStructureChange.id]: mgmtOrgStructureChange,
    [mgmtMotivationLeadership.id]: mgmtMotivationLeadership,
    [mgmtObCommunication.id]: mgmtObCommunication,
    [mgmtHrmDevelopment.id]: mgmtHrmDevelopment,
    [mgmtCorporateGovEthics.id]: mgmtCorporateGovEthics,
  },
};

export default managementBundle;
