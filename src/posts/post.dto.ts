import { ApiProperty } from '@nestjs/swagger';

export class PostDto {
  @ApiProperty({ description: 'The unique identifier of the post' })
  id: number;

  @ApiProperty({ description: 'The title of the post' })
  title: string;

  @ApiProperty({ description: 'The content of the post' })
  content: string;

  @ApiProperty({ description: 'The unique identifier of the author' })
  authorId: number;
}
