import z from 'zod';
/** Forms with payments in the range, most dollars raised first. */
export declare const zActBlueFundraisingFormsResponse: z.ZodArray<z.ZodObject<{
    form: z.ZodString;
    dollarsRaised: z.ZodNumber;
    contributionCount: z.ZodNumber;
}, z.core.$strip>>;
export type ActBlueFundraisingFormsResponse = z.infer<typeof zActBlueFundraisingFormsResponse>;
//# sourceMappingURL=ActBlueFundraisingFormsResponse.d.ts.map