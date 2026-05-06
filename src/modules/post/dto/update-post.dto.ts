import { PartialType } from '@nestjs/mapped-types';
import { CreatePostDto } from './create-post.dto';
import { PostStatusEnum } from '../entities/post.entity';
import { IsEnum, IsNotEmpty } from 'class-validator';

export class UpdatePostDto extends PartialType(CreatePostDto) { }



export class UpdatePostStatusDto {

    @IsNotEmpty()
    @IsEnum(PostStatusEnum)
    status: PostStatusEnum;
}