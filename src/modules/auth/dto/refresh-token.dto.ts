import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class RefreshTokenDto {
  @ApiPropertyOptional({ description: 'The refresh token to generate a new access token' })
  @IsOptional()
  @IsString()
  refreshToken?: string;
}
