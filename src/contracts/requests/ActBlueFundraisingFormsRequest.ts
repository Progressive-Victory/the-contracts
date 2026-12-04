import z from 'zod';

export const MAX_FUNDRAISING_FORMS_LIMIT = 100;

/** Query for `GET /actblue/fundraising/forms`. Omit dates for all time. */
export const zActBlueFundraisingFormsRequest = z.object({
	startDate: z.coerce.date().optional(),
	endDate: z.coerce.date().optional(),
	limit: z.coerce
		.number()
		.int()
		.min(1)
		.max(MAX_FUNDRAISING_FORMS_LIMIT)
		.optional(),
});

export type ActBlueFundraisingFormsRequest = z.infer<
	typeof zActBlueFundraisingFormsRequest
>;
