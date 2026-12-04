import z from 'zod';
export declare const MAX_FUNDRAISING_FORMS_LIMIT = 100;
/** Query for `GET /actblue/fundraising/forms`. Omit dates for all time. */
export declare const zActBlueFundraisingFormsRequest: z.ZodObject<{
    startDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    endDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    limit: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type ActBlueFundraisingFormsRequest = z.infer<typeof zActBlueFundraisingFormsRequest>;
//# sourceMappingURL=ActBlueFundraisingFormsRequest.d.ts.map