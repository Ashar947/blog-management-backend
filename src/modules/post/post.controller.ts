import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  Put,
  Query,
} from '@nestjs/common';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto, UpdatePostStatusDto } from './dto/update-post.dto';
import { UserRequest } from 'src/common/interface/user-request.interface';
import { Public } from 'src/common/decorator/public.decorator';
import { Types } from 'mongoose';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Posts')
@Controller('post')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new post (Author only)' })
  @ApiBody({ type: CreatePostDto })
  @ApiResponse({ status: 201, description: 'Post created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden (Only authors allowed)' })
  create(@Body() createPostDto: CreatePostDto, @Req() req: UserRequest) {
    return this.postService.create(createPostDto, req.user);
  }

  @Get()
  @Public()
  @ApiOperation({ summary: 'Get all published posts' })
  @ApiResponse({ status: 200, description: 'List of published posts' })
  async getPublishedPosts(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('search') search?: string,
    @Query('tag') tag?: string,
  ) {
    return this.postService.getPublishedPosts({
      page: page ? parseInt(page, 10) : 1,
      pageSize: pageSize ? parseInt(pageSize, 10) : 10,
      search,
      tag,
    });
  }

  @Get('my')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all posts of the logged-in author' })
  @ApiResponse({ status: 200, description: 'List of author posts' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getAuthorPosts(
    @Req() req: UserRequest,
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('search') search?: string,
    @Query('tag') tag?: string,
  ) {
    return this.postService.getAuthorPosts(req.user, {
      page: page ? parseInt(page, 10) : 1,
      pageSize: pageSize ? parseInt(pageSize, 10) : 10,
      search,
      tag,
    });
  }

  @Get('/id/:id')
  @Public()
  @ApiOperation({ summary: 'Get a post by ID' })
  @ApiParam({
    name: 'id',
    type: String,
    example: '64f1ad31c2de46e015e95f77',
    description: 'Post ID (MongoDB ObjectId)',
  })
  @ApiResponse({ status: 200, description: 'Post found' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  findOne(@Param('id') id: string) {
    return this.postService.findOne(new Types.ObjectId(id));
  }

  @Patch('/id/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update post status (Author only)' })
  @ApiParam({
    name: 'id',
    type: String,
    example: '64f1ad31c2de46e015e95f77',
    description: 'Post ID (MongoDB ObjectId)',
  })
  @ApiBody({ type: UpdatePostStatusDto })
  @ApiResponse({ status: 200, description: 'Post status updated' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  updatePostStatus(
    @Param('id') id: string,
    @Body() dto: UpdatePostStatusDto,
    @Req() req: UserRequest,
  ) {
    return this.postService.updatePostStatus(
      new Types.ObjectId(id),
      dto,
      req.user,
    );
  }

  @Put('/id/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update full post (Author only)' })
  @ApiParam({
    name: 'id',
    type: String,
    example: '64f1ad31c2de46e015e95f77',
    description: 'Post ID (MongoDB ObjectId)',
  })
  @ApiBody({ type: UpdatePostDto })
  @ApiResponse({ status: 200, description: 'Post updated successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  updatePost(
    @Param('id') id: string,
    @Body() dto: UpdatePostDto,
    @Req() req: UserRequest,
  ) {
    return this.postService.updatePost(new Types.ObjectId(id), dto, req.user);
  }

  @Delete('/id/:id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a post (Author only)' })
  @ApiParam({
    name: 'id',
    type: String,
    example: '64f1ad31c2de46e015e95f77',
    description: 'Post ID (MongoDB ObjectId)',
  })
  @ApiResponse({ status: 200, description: 'Post deleted successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  remove(@Param('id') id: string, @Req() req: UserRequest) {
    return this.postService.remove(new Types.ObjectId(id), req.user);
  }
}
