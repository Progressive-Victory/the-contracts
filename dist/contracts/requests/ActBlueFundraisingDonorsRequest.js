import z from 'zod';
export const MAX_FUNDRAISING_DONORS_LIMIT = 100;
/** Query for `GET /actblue/fundraising/donors`. Omit dates for all time. */
export const zActBlueFundraisingDonorsRequest = z.object({
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    limit: z.coerce
        .number()
        .int()
        .min(1)
        .max(MAX_FUNDRAISING_DONORS_LIMIT)
        .optional(),
    /** Only payments through these contribution forms; omit for all forms. */
    forms: z.array(z.string()).optional(),
});
//# sourceMappingURL=ActBlueFundraisingDonorsRequest.js.map