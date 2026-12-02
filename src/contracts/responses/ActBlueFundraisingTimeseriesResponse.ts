import z from 'zod';

/** One entry per requested bucket, in the same order as the request. */
export const zActBlueFundraisingTimeseriesResponse = z.array(
	z.object({
		start: z.coerce.date(),
		end: z.coerce.date(),
		oneTimeDollarsRaised: z.number(),
		recurringDollarsRaised: z.number(),
		totalContributionCount: z.number(),
	})
);

export type ActBlueFundraisingTimeseriesResponse = z.infer<
	typeof zActBlueFundraisingTimeseriesResponse
>;
