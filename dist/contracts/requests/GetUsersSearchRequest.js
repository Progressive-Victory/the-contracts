import { zBoolQuery, zEnumQuery, zIntArrayQuery, zStateArrayQuery, } from '../../util/index.js';
import { VerificationStatus } from '../data/index.js';
import { zSearchRequest } from './SearchRequest.js';
export const zGetUsersSearchRequest = zSearchRequest.extend({
    hasLinkedDonors: zBoolQuery,
    roleIds: zIntArrayQuery,
    states: zStateArrayQuery,
    hasState: zBoolQuery,
    verificationStatus: zEnumQuery(VerificationStatus),
});
//# sourceMappingURL=GetUsersSearchRequest.js.map