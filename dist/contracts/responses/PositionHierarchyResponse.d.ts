import z from 'zod';
export declare const zPositionHierarchyResponse: z.ZodObject<{
    positions: z.ZodArray<z.ZodObject<{
        id: z.ZodInt;
        name: z.ZodString;
        childRelationships: z.ZodArray<z.ZodObject<{
            id: z.ZodInt;
            type: z.ZodEnum<typeof import("../data/Position.js").RelationshipTypes>;
        }, z.core.$strip>>;
        userIds: z.ZodArray<z.ZodInt>;
        type: z.ZodEnum<typeof import("../data/Position.js").PositionTypes>;
        seats: z.ZodNullable<z.ZodInt>;
        permissions: z.ZodArray<z.ZodObject<{
            id: z.ZodInt;
            name: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    users: z.ZodArray<z.ZodObject<{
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
        verificationStatus: z.ZodEnum<typeof import("../data/VerificationStatus.js").VerificationStatus>;
        discordUsers: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            username: z.ZodString;
            image: z.ZodString;
            userId: z.ZodNullable<z.ZodNumber>;
            email: z.ZodNullable<z.ZodString>;
            status: z.ZodNullable<z.ZodEnum<typeof import("../data/DiscordUser.js").DiscordUserStatus>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PositionHierarchyResponse = z.infer<typeof zPositionHierarchyResponse>;
//# sourceMappingURL=PositionHierarchyResponse.d.ts.map