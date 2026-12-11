import type { SubjectContentBundle } from '../../types/content';
import { secCybersecurityArchitecture } from './sec-cybersecurity-architecture';
import { secInsurgencyLweExtremism } from './sec-insurgency-lwe-extremism';
import { secBorderCoastalManagement } from './sec-border-coastal-management';
import { secMoneyLaunderingForces } from './sec-money-laundering-forces';

const securityBundle: SubjectContentBundle = {
  subjectId: 'internal-security',
  topics: {
    'sec-cybersecurity-architecture': secCybersecurityArchitecture,
    'sec-insurgency-lwe-extremism': secInsurgencyLweExtremism,
    'sec-border-coastal-management': secBorderCoastalManagement,
    'sec-money-laundering-forces': secMoneyLaunderingForces,
  },
};

export default securityBundle;
