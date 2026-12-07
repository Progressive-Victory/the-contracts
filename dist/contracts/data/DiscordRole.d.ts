import z from 'zod';
export declare const zDiscordRole: z.ZodObject<{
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
}, z.core.$strip>;
export type DiscordRole = z.infer<typeof zDiscordRole>;
//# sourceMappingURL=DiscordRole.d.ts.map