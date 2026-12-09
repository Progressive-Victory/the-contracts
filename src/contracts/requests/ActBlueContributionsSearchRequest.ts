import { zBoolQuery } from '../../util/index.js';
import { zSearchRequest } from './SearchRequest.js';
import z from 'zod';

export const zActBlueContributionsSearchRequest = zSearchRequest.extend({
	isFirstDonation: zBoolQuery,
});

export type ActBlueContributionsSearchRequest = z.infer<
	typeof zActBlueContributionsSearchRequest
>;
