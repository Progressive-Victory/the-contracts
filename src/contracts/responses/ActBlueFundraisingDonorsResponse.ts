import z from 'zod';

/** Donors with payments in the range, most dollars given first. */
export const zActBlueFundraisingDonorsResponse = z.array(
	z.object({
		email: z.string(),
		firstName: z.string().nullable(),
		lastName: z.string().nullable(),
		dollarsRaised: z.number(),
		/** Payments (line items), matching how ActBlue counts contributions. */
		contributionCount: z.number(),
	})
);

export type ActBlueFundraisingDonorsResponse = z.infer<
	typeof zActBlueFundraisingDonorsResponse
>;
