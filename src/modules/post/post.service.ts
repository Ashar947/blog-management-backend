import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto, UpdatePostStatusDto } from './dto/update-post.dto';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { QueryFilter, Types } from 'mongoose';
import { Post, PostStatusEnum } from './entities/post.entity';
import { UserInterface } from 'src/common/interface/user-request.interface';
import { ListParams } from 'src/common/interface/list-params.interface';

@Injectable()
export class PostService {
  constructor(
    @InjectModel('Post')
    private PostModel: mongoose.Model<Post>,
  ) {}

  async countDocuments(filter: QueryFilter<Post>) {
    return await this.PostModel.countDocuments(filter);
  }

  async create(createPostDto: CreatePostDto, user: UserInterface) {
    const post = await this.PostModel.create({
      ...createPostDto,
      authorId: user._id,
    });
    return { message: 'Post Created Successfully', data: { post } };
  }

  async getPublishedPosts(params: ListParams) {
    const { page, pageSize, search, tag } = params;
    const query: any = { status: PostStatusEnum.PUBLISHED };

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    if (tag) {
      query.tags = tag;
    }

    const skip = (page - 1) * pageSize;
    const total = await this.PostModel.countDocuments(query);
    const posts = await this.PostModel.find(query)
      .populate('authorId', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageSize)
      .lean();

    return {
      message: 'Posts Fetched Successfully',
      data: { posts, total, page, pageSize },
    };
  }

  async getAuthorPosts(user: UserInterface, params: ListParams) {
    const { page, pageSize, search, tag } = params;
    const query: any = { authorId: user._id };

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    if (tag) {
      query.tags = tag;
    }

    const skip = (page - 1) * pageSize;
    const total = await this.PostModel.countDocuments(query);
    const posts = await this.PostModel.find(query)
      .populate('authorId', 'name email')
      .sort({
        createdAt: -1,
      })
      .skip(skip)
      .limit(pageSize)
      .lean();

    return {
      message: 'Posts Fetched Successfully',
      data: { posts, total, page, pageSize },
    };
  }

  async findOne(id: Types.ObjectId) {
    const post = await this.PostModel.findById(id)
      .populate('authorId', 'name email')
      .lean();

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return { message: 'Post Fetched Successfully', data: { post } };
  }

  async findById(id: Types.ObjectId) {
    return await this.PostModel.findById(id);
  }

  async updatePostStatus(
    id: Types.ObjectId,
    dto: UpdatePostStatusDto,
    user: UserInterface,
  ) {
    const post = await this.PostModel.findOne({ _id: id, authorId: user._id });

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    post.status = dto.status;
    await post.save();

    return { message: 'Post Status Updated Successfully', data: { post } };
  }

  async updatePost(
    id: Types.ObjectId,
    dto: UpdatePostDto,
    user: UserInterface,
  ) {
    const find = await this.PostModel.find({
      _id: id,
      authorId: user._id,
    });

    if (!find) {
      throw new NotFoundException('Post not found');
    }

    const post = await this.PostModel.findByIdAndUpdate(
      id,
      { $set: dto },
      { new: true },
    );
    return { message: 'Post Updated Successfully', data: { post } };
  }

  // DELETE POST
  async remove(id: Types.ObjectId, user: UserInterface) {
    const post = await this.PostModel.find({
      _id: id,
      authorId: user._id,
    });

    if (!post) {
      throw new NotFoundException('Post not found');
    }
    await this.PostModel.deleteOne({
      _id: id,
    });

    return { message: 'Post deleted successfully' };
  }
}
