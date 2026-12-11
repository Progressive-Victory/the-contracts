import { zMutationRequest } from './MutationRequest.js';
import { zUpdateMembershipRequest } from './UpdateMembershipRequest.js';
import { zUpdateUserRequest } from './UpdateUserRequest.js';
import z from 'zod';
export const MAX_SAVE_MEMBERSHIPS_UPDATES = 500;
export const zSaveMembershipsRequest = zMutationRequest.extend({
    updates: z
        .array(z.object({
        donorEmail: z.string(),
        // Applied to the user linked to the donor; only the fields the panel edits.
        user: zUpdateUserRequest
            .pick({
            email: true,
            phone: true,
            firstName: true,
            lastName: true,
            address: true,
        })
            .optional(),
        membership: zUpdateMembershipRequest
            .omit({ metaData: true })
            .optional(),
    }))
        .min(1)
        .max(MAX_SAVE_MEMBERSHIPS_UPDATES),
});
//# sourceMappingURL=SaveMembershipsRequest.js.map