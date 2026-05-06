import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { RolesTypeEnum, User } from '../user/entities/user.entity';
import { UserService } from '../user/user.service';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { UserInterface } from 'src/common/interface/user-request.interface';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}

  async register(dto: CreateUserDto) {
    const find = await this.userService.findOneByEmail(dto.email);
    if (find) {
      throw new BadRequestException('Email already exists');
    }
    const user = await this.userService.create({
      ...dto,
      role: RolesTypeEnum.AUTHOR,
    });
    return { message: 'User created successfully', data: { user } };
  }

  async login(dto: LoginDto) {
    const find = await this.userService.findOneByEmail(dto.email);
    if (!find) {
      throw new BadRequestException('Email or password is incorrect');
    }
    const isMatch = await bcrypt.compare(dto.password, find.password);
    if (!isMatch) {
      throw new BadRequestException('Email or password is incorrect');
    }
    const accessToken = jwt.sign(
      { userId: find.id },
      process.env.ACCESS_SECRET as string,
      { expiresIn: '1d' },
    );

    const refreshToken = jwt.sign(
      { userId: find.id },
      process.env.ACCESS_SECRET as string,
      { expiresIn: '3d' },
    );
    return {
      message: 'Login successful',
      data: {
        user: { ...find.toObject(), password: undefined },
        accessToken,
        refreshToken,
      },
    };
  }

  async logout(user: UserInterface) {
    return { message: 'Logout successful', data: { user } };
  }

  async refreshToken(refreshToken?: string) {
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token is required');
    }

    try {
      const decoded = jwt.verify(
        refreshToken,
        process.env.ACCESS_SECRET as string,
      ) as { userId: string };

      const user = await this.userService.findOneById(decoded.userId);
      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      const accessToken = jwt.sign(
        { userId: user.id },
        process.env.ACCESS_SECRET as string,
        { expiresIn: '1d' },
      );

      return {
        message: 'Token refreshed successfully',
        data: { accessToken },
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }
}
