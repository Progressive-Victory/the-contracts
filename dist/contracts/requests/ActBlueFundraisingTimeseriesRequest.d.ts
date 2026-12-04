import z from 'zod';
export declare const MAX_FUNDRAISING_TIMESERIES_BUCKETS = 400;
export declare const MAX_FUNDRAISING_TIMESERIES_FORMS = 100;
export declare const zFundraisingTimeseriesBucket: z.ZodObject<{
    start: z.ZodCoercedDate<unknown>;
    end: z.ZodCoercedDate<unknown>;
}, z.core.$strip>;
export declare const zActBlueFundraisingTimeseriesRequest: z.ZodObject<{
    buckets: z.ZodArray<z.ZodObject<{
        start: z.ZodCoercedDate<unknown>;
        end: z.ZodCoercedDate<unknown>;
    }, z.core.$strip>>;
    form: z.ZodOptional<z.ZodString>;
    forms: z.ZodOptional<z.ZodArray<z.ZodString>>;
    refcode1: z.ZodOptional<z.ZodString>;
    refcode2: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type FundraisingTimeseriesBucket = z.infer<typeof zFundraisingTimeseriesBucket>;
export type ActBlueFundraisingTimeseriesRequest = z.infer<typeof zActBlueFundraisingTimeseriesRequest>;
//# sourceMappingURL=ActBlueFundraisingTimeseriesRequest.d.ts.map