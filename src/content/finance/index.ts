import type { SubjectContentBundle } from '../../types/content';
import { finIndianFinancialSystem } from './fin-indian-financial-system';
import { finMoneyCapitalMarkets } from './fin-money-capital-markets';
import { finDerivativesBondsValuation } from './fin-derivatives-bonds-valuation';
import { finBankingNbfcReforms } from './fin-banking-nbfc-reforms';
import { finRiskCorporateGovernance } from './fin-risk-corporate-governance';
import { finFinancialInclusionAlternates } from './fin-financial-inclusion-alternates';

const financeBundle: SubjectContentBundle = {
  subjectId: 'finance',
  topics: {
    [finIndianFinancialSystem.id]: finIndianFinancialSystem,
    [finMoneyCapitalMarkets.id]: finMoneyCapitalMarkets,
    [finDerivativesBondsValuation.id]: finDerivativesBondsValuation,
    [finBankingNbfcReforms.id]: finBankingNbfcReforms,
    [finRiskCorporateGovernance.id]: finRiskCorporateGovernance,
    [finFinancialInclusionAlternates.id]: finFinancialInclusionAlternates,
  },
};

export default financeBundle;
