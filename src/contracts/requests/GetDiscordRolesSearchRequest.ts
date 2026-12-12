import { zSearchRequest } from './SearchRequest.js';
import z from 'zod';

export const zGetDiscordRolesSearchRequest = zSearchRequest.extend({
	isHoist: z.boolean().optional(),
	isMentionable: z.boolean().optional(),
});

export type GetDiscordRolesSearchRequest = z.infer<
	typeof zGetDiscordRolesSearchRequest
>;
