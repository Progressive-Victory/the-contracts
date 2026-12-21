import z from 'zod';
/** Donors with payments in the range, most dollars given first. */
export declare const zActBlueFundraisingDonorsResponse: z.ZodArray<z.ZodObject<{
    email: z.ZodString;
    firstName: z.ZodNullable<z.ZodString>;
    lastName: z.ZodNullable<z.ZodString>;
    dollarsRaised: z.ZodNumber;
    contributionCount: z.ZodNumber;
}, z.core.$strip>>;
export type ActBlueFundraisingDonorsResponse = z.infer<typeof zActBlueFundraisingDonorsResponse>;
//# sourceMappingURL=ActBlueFundraisingDonorsResponse.d.ts.map