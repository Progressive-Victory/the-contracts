import z from 'zod';
export var VerificationStatus;
(function (VerificationStatus) {
    VerificationStatus["UNVERIFIED"] = "unverified";
    VerificationStatus["PARTIALLY_VERIFIED"] = "partially_verified";
    VerificationStatus["VERIFIED"] = "verified";
    VerificationStatus["VERIFIED_PLUS"] = "verified_plus";
})(VerificationStatus || (VerificationStatus = {}));
export const zVerificationStatus = z.enum(VerificationStatus);
//# sourceMappingURL=VerificationStatus.js.map