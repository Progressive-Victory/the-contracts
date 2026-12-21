import { zDiscordUser } from '../data/DiscordUser.js';
import z from 'zod';

export const zCreateOrUpdateDiscordRoleRequest = z.object({
	discordRolePrimaryColor: z.string(),
	discordRoleSecondaryColor: z.string(),
	discordRoleTertiaryColor: z.string(),
	createdAtUtc: z.coerce.date(),
	hoist: z.boolean(),
	discordIcon: z.string().nullable(),
	discordId: z.string().max(20).min(20),
	mentionable: z.boolean(),
	name: z.string(),
	discordPosition: z.number().int(),
	unicodeEmoji: z.string().nullable(),
	discordPermissions: z.coerce.bigint(),
	members: z.array(zDiscordUser).optional(),
});

export type CreateOrUpdateDiscordRoleRequest = z.infer<
	typeof zCreateOrUpdateDiscordRoleRequest
>;
