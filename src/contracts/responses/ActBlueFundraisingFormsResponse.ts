import z from 'zod';

/** Forms with payments in the range, most dollars raised first. */
export const zActBlueFundraisingFormsResponse = z.array(
	z.object({
		form: z.string(),
		dollarsRaised: z.number(),
		/** Payments (line items), matching how ActBlue counts contributions. */
		contributionCount: z.number(),
	})
);

export type ActBlueFundraisingFormsResponse = z.infer<
	typeof zActBlueFundraisingFormsResponse
>;
