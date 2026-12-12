import { zBoolQuery, zIntArrayQuery, zStateArrayQuery, } from '../../util/index.js';
import { zSearchRequest } from './SearchRequest.js';
export const zGetUsersSearchRequest = zSearchRequest.extend({
    hasLinkedDonors: zBoolQuery,
    roleIds: zIntArrayQuery,
    states: zStateArrayQuery,
    hasState: zBoolQuery,
});
//# sourceMappingURL=GetUsersSearchRequest.js.map