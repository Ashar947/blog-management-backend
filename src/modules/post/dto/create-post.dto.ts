import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsArray,
  ArrayNotEmpty,
  ArrayUnique,
} from 'class-validator';
import { PostStatusEnum } from '../entities/post.entity';

export class CreatePostDto {
  @ApiProperty({
    example: 'Understanding Microservices Architecture',
    description: 'Title of the post',
  })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({
    example:
      'This post explains how microservices work in distributed systems...',
    description: 'Content/body of the post',
  })
  @IsNotEmpty()
  @IsString()
  content: string;

  @ApiProperty({
    enum: PostStatusEnum,
    example: PostStatusEnum.PUBLISHED,
    description: 'Current status of the post',
  })
  @IsNotEmpty()
  @IsEnum(PostStatusEnum)
  status: PostStatusEnum;

  @ApiProperty({
    type: [String],
    example: ['nestjs', 'backend', 'microservices'],
    description: 'Tags related to the post',
  })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsString({ each: true })
  tags: string[];
}
