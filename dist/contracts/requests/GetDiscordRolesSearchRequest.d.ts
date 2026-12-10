import z from 'zod';
export declare const zGetDiscordRolesSearchRequest: z.ZodObject<{
    page: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>, z.ZodNumber>>;
    limit: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<number, string>>, z.ZodNumber>>;
    searchField: z.ZodOptional<z.ZodString>;
    sortField: z.ZodOptional<z.ZodString>;
    query: z.ZodOptional<z.ZodString>;
    sort: z.ZodOptional<z.ZodEnum<typeof import("./SearchRequest.js").SortDirection>>;
    isHoist: z.ZodOptional<z.ZodBoolean>;
    isMentionable: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type GetDiscordRolesSearchRequest = z.infer<typeof zGetDiscordRolesSearchRequest>;
//# sourceMappingURL=GetDiscordRolesSearchRequest.d.ts.map