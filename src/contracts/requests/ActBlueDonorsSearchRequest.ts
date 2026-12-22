import { zBoolQuery } from '../../util/index.js';
import { zSearchRequest } from './SearchRequest.js';
import z from 'zod';

export const zActBlueDonorsSearchRequest = zSearchRequest.extend({
	hasLinkedUser: zBoolQuery,
});

export type ActBlueDonorsSearchRequest = z.infer<
	typeof zActBlueDonorsSearchRequest
>;
