import { zBoolQuery } from '../../util/types.js';
import { membershipTiers } from '../data/Membership.js';
import { zSearchRequest } from './SearchRequest.js';
import z from 'zod';

export const zMembershipSearchRequest = zSearchRequest.extend({
	isBenefitEligible: zBoolQuery,
	isMember: zBoolQuery,
	isActive: zBoolQuery,
	hasLinkedUser: zBoolQuery,
	tier: z.enum([...membershipTiers, 'none']).optional(),
});

export type MembershipSearchRequest = z.infer<typeof zMembershipSearchRequest>;
