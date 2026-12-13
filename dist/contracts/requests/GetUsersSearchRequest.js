import { zBoolQuery, zEnumQuery, zIntArrayQuery, zIntQuery, zStateArrayQuery, } from '../../util/index.js';
import { VerificationStatus } from '../data/index.js';
import { zSearchRequest } from './SearchRequest.js';
export const zGetUsersSearchRequest = zSearchRequest.extend({
    hasLinkedDonors: zBoolQuery,
    roleIds: zIntArrayQuery,
    states: zStateArrayQuery,
    hasState: zBoolQuery,
    verificationStatus: zEnumQuery(VerificationStatus),
    minAge: zIntQuery,
    maxAge: zIntQuery,
    hasBirthdate: zBoolQuery,
});
//# sourceMappingURL=GetUsersSearchRequest.js.map