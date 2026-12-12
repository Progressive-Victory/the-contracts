import {
	zBoolQuery,
	zIntArrayQuery,
	zStateArrayQuery,
} from '../../util/index.js';
import { zSearchRequest } from './SearchRequest.js';
import z from 'zod';

export const zGetUsersSearchRequest = zSearchRequest.extend({
	hasLinkedDonors: zBoolQuery,
	roleIds: zIntArrayQuery,
	states: zStateArrayQuery,
	hasState: zBoolQuery,
});

export type GetUsersSearchRequest = z.infer<typeof zGetUsersSearchRequest>;
