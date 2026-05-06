import { Controller, Get, Req } from '@nestjs/common';
import { UserService } from './user.service';
import { Roles } from 'src/common/decorator/role.decorator';
import { RolesTypeEnum } from './entities/user.entity';
import { UserRequest } from 'src/common/interface/user-request.interface';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Users')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('dashboard')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get dashboard data for author' })
  @ApiResponse({
    status: 200,
    description: 'Dashboard data retrieved successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden (Only authors allowed)',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  @Roles(RolesTypeEnum.AUTHOR)
  async dashboard(@Req() req: UserRequest) {
    return await this.userService.dashboard(req.user);
  }
}
