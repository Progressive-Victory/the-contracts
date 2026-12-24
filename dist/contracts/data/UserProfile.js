import { zDiscordUser } from './DiscordUser.js';
import { zVerificationStatus } from './VerificationStatus.js';
import z from 'zod';
export const zUserProfile = z.object({
    id: z.number(),
    email: z.string().nullable(),
    preferredName: z.string().nullable(),
    firstName: z.string().nullable(),
    lastName: z.string().nullable(),
    birthdate: z.coerce.date().nullable(),
    createdAtUtc: z.coerce.date().nullable(),
    lastModifiedUtc: z.coerce.date().nullable(),
    aliases: z.array(z.string()),
    preferredPronouns: z.string().nullable(),
    verificationStatus: zVerificationStatus,
    discordUsers: z.array(zDiscordUser),
});
//# sourceMappingURL=UserProfile.js.map