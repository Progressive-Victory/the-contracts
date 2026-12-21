import { zPermission } from './Permission.js';
import z from 'zod';
export var PositionTypes;
(function (PositionTypes) {
    PositionTypes[PositionTypes["POSITION"] = 0] = "POSITION";
    PositionTypes[PositionTypes["POSITION_GROUP"] = 1] = "POSITION_GROUP";
    PositionTypes[PositionTypes["PERMISSION_GROUP"] = 2] = "PERMISSION_GROUP";
    PositionTypes[PositionTypes["DISPLAY_GROUP"] = 3] = "DISPLAY_GROUP";
    PositionTypes[PositionTypes["ROLE_GROUP"] = 4] = "ROLE_GROUP";
})(PositionTypes || (PositionTypes = {}));
export var RelationshipTypes;
(function (RelationshipTypes) {
    RelationshipTypes[RelationshipTypes["OWNER"] = 0] = "OWNER";
    RelationshipTypes[RelationshipTypes["MANAGER"] = 1] = "MANAGER";
    RelationshipTypes[RelationshipTypes["SUPERVISOR"] = 2] = "SUPERVISOR";
    RelationshipTypes[RelationshipTypes["TEAM"] = 3] = "TEAM";
    RelationshipTypes[RelationshipTypes["ROLE"] = 4] = "ROLE";
    RelationshipTypes[RelationshipTypes["GROUP"] = 5] = "GROUP";
})(RelationshipTypes || (RelationshipTypes = {}));
export const zPositionTypes = z.enum(PositionTypes);
export const zRelationshipTypes = z.enum(RelationshipTypes);
export const zRelationship = z.object({
    id: z.int(),
    type: zRelationshipTypes,
});
export const zPosition = z.object({
    id: z.int(),
    name: z.string(),
    childRelationships: z.array(zRelationship),
    userIds: z.array(z.int()),
    type: zPositionTypes,
    seats: z.int().nullable(),
    permissions: z.array(zPermission),
});
//# sourceMappingURL=Position.js.map