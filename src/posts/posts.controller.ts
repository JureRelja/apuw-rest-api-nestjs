import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  UseGuards,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostDto } from './post.dto';
import { RoleKey } from '../role.decorator';
import { Role } from '../role.enum';
import { AuthGuard } from '../auth.guard';
import { RolesGuard } from 'src/roles.guard';

@Controller('posts')
@UseGuards(AuthGuard, RolesGuard)
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @RoleKey(Role.Admin)
  @Post()
  create(@Body() createPostDto: PostDto) {
    return this.postsService.create(createPostDto);
  }

  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(+id);
  }

  @RoleKey(Role.Admin)
  @Put(':id')
  update(@Param('id') id: string, @Body() updatePostDto: PostDto) {
    return this.postsService.update(+id, updatePostDto);
  }

  @RoleKey(Role.Admin)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(+id);
  }
}
