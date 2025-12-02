import { Injectable } from '@nestjs/common';
import { PostDto } from './post.dto';
import { posts } from '../data';

@Injectable()
export class PostsService {
  create(createPostDto: PostDto) {
    const newPost = {
      id: posts.length + 1,
      title: createPostDto.title,
      content: createPostDto.content,
      authorId: createPostDto.authorId,
    } satisfies PostDto;

    posts.push(newPost);

    return newPost;
  }

  findAll() {
    return posts;
  }

  findOne(id: number) {
    return posts.find((post) => post.id === id);
  }

  update(id: number, updatePostDto: PostDto) {
    const postIndex = posts.findIndex((post) => post.id === id);

    if (postIndex === -1) {
      return null;
    }

    posts[postIndex] = updatePostDto;

    return posts[postIndex];
  }

  remove(id: number) {
    const postIndex = posts.findIndex((post) => post.id === id);

    if (postIndex === -1) {
      return null;
    }

    posts.splice(postIndex, 1);
  }
}
