import z from 'zod';

export const MAX_FUNDRAISING_TIMESERIES_BUCKETS = 400;
export const MAX_FUNDRAISING_TIMESERIES_FORMS = 100;

export const zFundraisingTimeseriesBucket = z
	.object({
		start: z.coerce.date(),
		end: z.coerce.date(),
	})
	.refine(({ start, end }) => start <= end, {
		message: 'Bucket start must not be after its end',
	});

export const zActBlueFundraisingTimeseriesRequest = z.object({
	buckets: z
		.array(zFundraisingTimeseriesBucket)
		.min(1)
		.max(MAX_FUNDRAISING_TIMESERIES_BUCKETS)
		.refine(
			(buckets) =>
				buckets.every(
					(bucket, i) => i === 0 || bucket.start > buckets[i - 1]!.end
				),
			{ message: 'Buckets must be in order and must not overlap' }
		),
	/** @deprecated Use `forms`. */
	form: z.string().optional(),
	/** Only these contribution forms; omit or leave empty for all forms. */
	forms: z.array(z.string()).max(MAX_FUNDRAISING_TIMESERIES_FORMS).optional(),
	refcode1: z.string().optional(),
	refcode2: z.string().optional(),
});

export type FundraisingTimeseriesBucket = z.infer<
	typeof zFundraisingTimeseriesBucket
>;
export type ActBlueFundraisingTimeseriesRequest = z.infer<
	typeof zActBlueFundraisingTimeseriesRequest
>;
