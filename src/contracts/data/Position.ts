import { zPermission } from './Permission.js';
import z from 'zod';

export enum PositionTypes {
	POSITION = 0,
	POSITION_GROUP = 1,
	PERMISSION_GROUP = 2,
	DISPLAY_GROUP = 3,
	ROLE_GROUP = 4,
}

export enum RelationshipTypes {
	OWNER = 0,
	MANAGER = 1,
	SUPERVISOR = 2,
	TEAM = 3,
	ROLE = 4,
	GROUP = 5,
}

export const zPositionTypes = z.enum(PositionTypes);

export const zRelationshipTypes = z.enum(RelationshipTypes);

export const zRelationship = z.object({
	id: z.int(),
	type: zRelationshipTypes,
});

export type Relationship = z.infer<typeof zRelationship>;

export const zPosition = z.object({
	id: z.int(),
	name: z.string(),
	childRelationships: z.array(zRelationship),
	userIds: z.array(z.int()),
	type: zPositionTypes,
	seats: z.int().nullable(),
	permissions: z.array(zPermission),
});

export type Position = z.infer<typeof zPosition>;
