import { SetMetadata } from '@nestjs/common';
import { RolesTypeEnum } from 'src/modules/user/entities/user.entity';

export type RolesType = RolesTypeEnum;
export const ROLES_TYPE_KEY = 'roles';
export const Roles = (...role: RolesType[]) => SetMetadata(ROLES_TYPE_KEY, role);