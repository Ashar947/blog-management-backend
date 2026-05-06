import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import mongoose, { Types } from 'mongoose';
import { UserInterface } from 'src/common/interface/user-request.interface';
import { PostService } from '../post/post.service';
import { PostStatusEnum } from '../post/entities/post.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Comment } from './entities/comment.entity';

@Injectable()
export class CommentService {
  constructor(
    private readonly postService: PostService,
    @InjectModel('Comment')
    private CommentModel: mongoose.Model<Comment>,
  ) {}

  async createCommentByPostId(
    dto: CreateCommentDto,
    postId: Types.ObjectId,
    user: UserInterface,
  ) {
    const post = await this.postService.findById(postId);
    if (!post) {
      throw new NotFoundException('Invalid Post.');
    }
    if (post.status != PostStatusEnum.PUBLISHED) {
      throw new BadRequestException('Post is not published.');
    }
    const comment = await this.CommentModel.create({
      content: dto.content,
      userId: user._id,
      postId: postId,
    });
    return { message: 'Comment Added Successfully.', data: { comment } };
  }

  async findAllCommentsByPostId(postId: Types.ObjectId) {
    const comments = await this.CommentModel.find({
      postId: postId,
    })
      .populate('userId', 'name email role')
      .lean();
    return { data: { comments }, message: 'Comments Fetched Successfully.' };
  }
}
