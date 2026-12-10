import { zBoolQuery, zIntArrayQuery } from '../../util/index.js';
import { zSearchRequest } from './SearchRequest.js';
import z from 'zod';

export const zGetUsersSearchRequest = zSearchRequest.extend({
	hasLinkedDonors: zBoolQuery,
	roleIds: zIntArrayQuery,
});

export type GetUsersSearchRequest = z.infer<typeof zGetUsersSearchRequest>;
