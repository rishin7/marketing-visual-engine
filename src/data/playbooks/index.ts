import type { MetricPlaybook } from '../../types';
import { CORE_PLAYBOOKS } from './corePlaybooks';
import { EXPANDED_PLAYBOOKS_A } from './expandedPlaybooksA';
import { EXPANDED_PLAYBOOKS_B } from './expandedPlaybooksB';

export const TERM_PLAYBOOKS: Record<string, MetricPlaybook> = {
  ...CORE_PLAYBOOKS,
  ...EXPANDED_PLAYBOOKS_A,
  ...EXPANDED_PLAYBOOKS_B,
};
