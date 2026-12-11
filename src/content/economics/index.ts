import type { SubjectContentBundle } from '../../types/content';
import { econBasicMicroeconomics } from './econ-basic-microeconomics';
import { econNationalIncome } from './econ-national-income';
import { econInflationBusinessCycles } from './econ-inflation-business-cycles';
import { econMonetaryPolicyRbi } from './econ-monetary-policy-rbi';
import { econFiscalPolicyBudget } from './econ-fiscal-policy-budget';
import { econPlanningReformsGrowth } from './econ-planning-reforms-growth';
import { econPovertyUnemploymentInclusion } from './econ-poverty-unemployment-inclusion';
import { econAgricultureIndustryInfra } from './econ-agriculture-industry-infra';
import { econExternalSectorBop } from './econ-external-sector-bop';

const economicsBundle: SubjectContentBundle = {
  subjectId: 'economics',
  topics: {
    'econ-basic-microeconomics': econBasicMicroeconomics,
    'econ-national-income': econNationalIncome,
    'econ-inflation-business-cycles': econInflationBusinessCycles,
    'econ-monetary-policy-rbi': econMonetaryPolicyRbi,
    'econ-fiscal-policy-budget': econFiscalPolicyBudget,
    'econ-planning-reforms-growth': econPlanningReformsGrowth,
    'econ-poverty-unemployment-inclusion': econPovertyUnemploymentInclusion,
    'econ-agriculture-industry-infra': econAgricultureIndustryInfra,
    'econ-external-sector-bop': econExternalSectorBop,
  },
};

export default economicsBundle;
