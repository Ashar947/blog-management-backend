import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, SchemaTypes, Types } from 'mongoose';

export enum PostStatusEnum {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
}

@Schema({
  timestamps: true, versionKey: false,
  toJSON: { virtuals: true, getters: true },
  toObject: { virtuals: true, getters: true },
})
export class Post extends Document<Types.ObjectId> {
  @Prop({ type: SchemaTypes.String, required: true })
  title: string;

  @Prop({ type: SchemaTypes.String, required: true })
  content: string;

  @Prop({ type: SchemaTypes.ObjectId, ref: "User", required: true })
  authorId: Types.ObjectId;

  @Prop({
    type: SchemaTypes.String,
    required: true,
    enum: PostStatusEnum,
    default: PostStatusEnum.DRAFT,
  })
  status: PostStatusEnum;

  @Prop({
    type: SchemaTypes.Array,
    required: true,
    default: [],
  })
  tags: string[];
}

export const PostSchema = SchemaFactory.createForClass(Post);

PostSchema.virtual('comments', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'postId',
  justOne: false,
});
