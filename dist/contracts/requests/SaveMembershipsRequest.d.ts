import z from 'zod';
export declare const MAX_SAVE_MEMBERSHIPS_UPDATES = 500;
export declare const zSaveMembershipsRequest: z.ZodObject<{
    metaData: z.ZodOptional<z.ZodObject<{
        userWhoUpdatedId: z.ZodOptional<z.ZodNumber>;
        dataSource: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    updates: z.ZodArray<z.ZodObject<{
        donorEmail: z.ZodString;
        user: z.ZodOptional<z.ZodObject<{
            firstName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            lastName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            phone: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            address: z.ZodOptional<z.ZodObject<{
                addressLine1: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                addressLine2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                city: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                county: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                state: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                zip: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        membership: z.ZodOptional<z.ZodObject<{
            membershipCardStatus: z.ZodOptional<z.ZodEnum<typeof import("../data/Membership.js").MembershipDeliverableStatus>>;
            membershipMerchStatus: z.ZodOptional<z.ZodEnum<typeof import("../data/Membership.js").MembershipDeliverableStatus>>;
            membershipFulfillmentStatus: z.ZodOptional<z.ZodEnum<typeof import("../data/Membership.js").MembershipFulfillmentStatus>>;
            shirtSize: z.ZodOptional<z.ZodNullable<z.ZodEnum<typeof import("../data/Membership.js").ShirtSize>>>;
            duesPayingMember: z.ZodOptional<z.ZodBoolean>;
            nameConfirmed: z.ZodOptional<z.ZodBoolean>;
            addressConfirmed: z.ZodOptional<z.ZodBoolean>;
            membershipBenefitEligible: z.ZodOptional<z.ZodBoolean>;
            discordConfirmed: z.ZodOptional<z.ZodBoolean>;
            cardPrinted: z.ZodOptional<z.ZodBoolean>;
            labelPrinted: z.ZodOptional<z.ZodBoolean>;
            itemsPackaged: z.ZodOptional<z.ZodBoolean>;
            benefitsShipped: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type SaveMembershipsRequest = z.infer<typeof zSaveMembershipsRequest>;
//# sourceMappingURL=SaveMembershipsRequest.d.ts.map