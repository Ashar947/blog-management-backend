import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesTypeEnum } from 'src/modules/user/entities/user.entity';
import { ROLES_TYPE_KEY } from '../decorator/role.decorator';


@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
  ) { }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<RolesTypeEnum[]>(
      ROLES_TYPE_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!requiredRoles) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const userRole = request.user.role;
    try {
      return requiredRoles.some((rolesType) => rolesType === userRole);
    } catch (error) {
      console.error(`Error checking user role: ${error.message}`);
      return false;
    }
  }
}