import { Controller, Get, Post, Body, Param, Req } from '@nestjs/common';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UserRequest } from 'src/common/interface/user-request.interface';
import { Types } from 'mongoose';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Comments')
@Controller('comment')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post('/post/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a comment for a specific post' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Post ID (MongoDB ObjectId)',
    example: '64f1ad31c2de46e015e95f77',
  })
  @ApiBody({ type: CreateCommentDto })
  @ApiResponse({
    status: 201,
    description: 'Comment created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input or Post ID',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  async createCommentByPostId(
    @Body() dto: CreateCommentDto,
    @Param('id') id: string,
    @Req() req: UserRequest,
  ) {
    return this.commentService.createCommentByPostId(
      dto,
      new Types.ObjectId(id),
      req.user,
    );
  }

  @Get('/post/:id')
  @ApiOperation({ summary: 'Get all comments for a specific post' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Post ID (MongoDB ObjectId)',
    example: '64f1ad31c2de46e015e95f77',
  })
  @ApiResponse({
    status: 200,
    description: 'List of comments retrieved successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid Post ID',
  })
  async findAllCommentsByPostId(@Param('id') id: string) {
    return await this.commentService.findAllCommentsByPostId(
      new Types.ObjectId(id),
    );
  }
}
