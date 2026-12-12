import z from 'zod';
export declare enum VerificationStatus {
    UNVERIFIED = "unverified",
    PARTIALLY_VERIFIED = "partially_verified",
    VERIFIED = "verified",
    VERIFIED_PLUS = "verified_plus"
}
export declare const zVerificationStatus: z.ZodEnum<typeof VerificationStatus>;
//# sourceMappingURL=VerificationStatus.d.ts.map