import z from 'zod';
export declare const MAX_FUNDRAISING_DONORS_LIMIT = 100;
/** Query for `GET /actblue/fundraising/donors`. Omit dates for all time. */
export declare const zActBlueFundraisingDonorsRequest: z.ZodObject<{
    startDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    endDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    limit: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    forms: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type ActBlueFundraisingDonorsRequest = z.infer<typeof zActBlueFundraisingDonorsRequest>;
//# sourceMappingURL=ActBlueFundraisingDonorsRequest.d.ts.map