import z from 'zod';
export declare const zUserProfile: z.ZodObject<{
    id: z.ZodNumber;
    email: z.ZodNullable<z.ZodString>;
    preferredName: z.ZodNullable<z.ZodString>;
    firstName: z.ZodNullable<z.ZodString>;
    lastName: z.ZodNullable<z.ZodString>;
    birthdate: z.ZodNullable<z.ZodCoercedDate<unknown>>;
    createdAtUtc: z.ZodNullable<z.ZodCoercedDate<unknown>>;
    lastModifiedUtc: z.ZodNullable<z.ZodCoercedDate<unknown>>;
    aliases: z.ZodArray<z.ZodString>;
    preferredPronouns: z.ZodNullable<z.ZodString>;
    verificationStatus: z.ZodEnum<typeof import("./VerificationStatus.js").VerificationStatus>;
    discordUsers: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        username: z.ZodString;
        image: z.ZodString;
        userId: z.ZodNullable<z.ZodNumber>;
        email: z.ZodNullable<z.ZodString>;
        status: z.ZodNullable<z.ZodEnum<typeof import("./DiscordUser.js").DiscordUserStatus>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type UserProfile = z.infer<typeof zUserProfile>;
//# sourceMappingURL=UserProfile.d.ts.map