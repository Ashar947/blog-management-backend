import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { RolesTypeEnum } from '../entities/user.entity';

export class CreateUserDto {
  @ApiProperty({
    example: 'Muhammad Ashar',
    description: 'Full name of the user',
    minLength: 3,
    maxLength: 32,
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(32)
  name: string;

  @ApiProperty({
    example: 'ashar@example.com',
    description: 'User email address',
  })
  @IsNotEmpty()
  @IsEmail()
  @IsString()
  email: string;

  @ApiProperty({
    example: 'StrongPass123',
    description: 'User password (8-32 characters)',
    minLength: 8,
    maxLength: 32,
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(8)
  @MaxLength(32)
  password: string;
}
