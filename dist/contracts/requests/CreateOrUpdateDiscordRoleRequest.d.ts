import z from 'zod';
export declare const zCreateOrUpdateDiscordRoleRequest: z.ZodObject<{
    discordRolePrimaryColor: z.ZodString;
    discordRoleSecondaryColor: z.ZodString;
    discordRoleTertiaryColor: z.ZodString;
    createdAtUtc: z.ZodCoercedDate<unknown>;
    hoist: z.ZodBoolean;
    discordIcon: z.ZodNullable<z.ZodString>;
    discordId: z.ZodString;
    mentionable: z.ZodBoolean;
    name: z.ZodString;
    discordPosition: z.ZodNumber;
    unicodeEmoji: z.ZodNullable<z.ZodString>;
    discordPermissions: z.ZodCoercedBigInt<unknown>;
    members: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        username: z.ZodString;
        image: z.ZodString;
        userId: z.ZodNullable<z.ZodNumber>;
        email: z.ZodNullable<z.ZodString>;
        status: z.ZodNullable<z.ZodEnum<typeof import("../data/DiscordUser.js").DiscordUserStatus>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type CreateOrUpdateDiscordRoleRequest = z.infer<typeof zCreateOrUpdateDiscordRoleRequest>;
//# sourceMappingURL=CreateOrUpdateDiscordRoleRequest.d.ts.map