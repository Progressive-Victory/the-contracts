import {
	zBoolQuery,
	zEnumQuery,
	zIntArrayQuery,
	zStateArrayQuery,
} from '../../util/index.js';
import { VerificationStatus } from '../data/index.js';
import { zSearchRequest } from './SearchRequest.js';
import z from 'zod';

export const zGetUsersSearchRequest = zSearchRequest.extend({
	hasLinkedDonors: zBoolQuery,
	roleIds: zIntArrayQuery,
	states: zStateArrayQuery,
	hasState: zBoolQuery,
	verificationStatus: zEnumQuery(VerificationStatus),
});

export type GetUsersSearchRequest = z.infer<typeof zGetUsersSearchRequest>;
