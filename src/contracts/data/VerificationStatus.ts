import z from 'zod';

export enum VerificationStatus {
	UNVERIFIED = 'unverified',
	PARTIALLY_VERIFIED = 'partially_verified',
	VERIFIED = 'verified',
	VERIFIED_PLUS = 'verified_plus',
}

export const zVerificationStatus = z.enum(VerificationStatus);
