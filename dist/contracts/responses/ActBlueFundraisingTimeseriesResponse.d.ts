import z from 'zod';
/** One entry per requested bucket, in the same order as the request. */
export declare const zActBlueFundraisingTimeseriesResponse: z.ZodArray<z.ZodObject<{
    start: z.ZodCoercedDate<unknown>;
    end: z.ZodCoercedDate<unknown>;
    oneTimeDollarsRaised: z.ZodNumber;
    recurringDollarsRaised: z.ZodNumber;
    totalContributionCount: z.ZodNumber;
}, z.core.$strip>>;
export type ActBlueFundraisingTimeseriesResponse = z.infer<typeof zActBlueFundraisingTimeseriesResponse>;
//# sourceMappingURL=ActBlueFundraisingTimeseriesResponse.d.ts.map