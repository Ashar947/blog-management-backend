import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Types } from 'mongoose';
import { RolesTypeEnum, User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
import { UserInterface } from 'src/common/interface/user-request.interface';
import { PostService } from '../post/post.service';
import { PostStatusEnum } from '../post/entities/post.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectModel('User')
    private UserModel: mongoose.Model<User>,
    private readonly postService: PostService,
  ) {}
  async create(dto: CreateUserDto & { role: RolesTypeEnum }) {
    return await this.UserModel.create({
      ...dto,
      password: await bcrypt.hash(dto.password, 10),
    });
  }

  async findOneByEmail(email: string) {
    return await this.UserModel.findOne({ email });
  }

  async findOneById(id: string) {
    return await this.UserModel.findById(new Types.ObjectId(id));
  }

  async dashboard(user: UserInterface) {
    const totalPosts = await this.postService.countDocuments({
      authorId: new Types.ObjectId(user._id),
    });
    const totalDraftPosts = await this.postService.countDocuments({
      authorId: new Types.ObjectId(user._id),
      status: PostStatusEnum.DRAFT,
    });
    const totalPublishedPosts = await this.postService.countDocuments({
      authorId: new Types.ObjectId(user._id),
      status: PostStatusEnum.PUBLISHED,
    });
    return {
      message: 'Dashboard data fetched successfully.',
      data: {
        totalPosts,
        totalDraftPosts,
        totalPublishedPosts,
      },
    };
  }
}
