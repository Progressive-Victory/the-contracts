import { zActBlueDonor, zMembershipTier, zUser } from '../data/index.js';
import z from 'zod';

export const zMembershipSummary = z.object({
	tier: zMembershipTier.nullable(),
	isActive: z.boolean(),
	activeAmount: z.number().nullable(),
	totalAmount: z.number(),
	monthsPaid: z.int(),
	firstPaidAt: z.coerce.date().nullable(),
	lastPaidAt: z.coerce.date().nullable(),
	memberSince: z.coerce.date().nullable(),
	contributionCount: z.int(),
});

export type MembershipSummary = z.infer<typeof zMembershipSummary>;

export const zMembershipsResponsePacket = z.object({
	donor: zActBlueDonor,
	customField: z
		.object({
			label: z.string(),
			answer: z.string(),
		})
		.nullable(),
	user: zUser.nullable(),
	summary: zMembershipSummary,
});

export type MembershipsResponsePacket = z.infer<
	typeof zMembershipsResponsePacket
>;
