import { PostDto } from './posts/post.dto';
import { Role } from './role.enum';
import { UserDto } from './users/user.dto';

export const tokens = [
  {
    id: 1,
    token:
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJPbmxpbmUgSldUIEJ1aWxkZXIiLCJpYXQiOjE3NjQ2ODExMTEsImV4cCI6MTc5NjIxNzExMSwiYXVkIjoid3d3LmV4YW1wbGUuY29tIiwic3ViIjoianJvY2tldEBleGFtcGxlLmNvbSIsIm5hbWUiOiJBbGljZSIsInJvbGUiOiJhZG1pbiJ9.BwHPkHF5D_IFgRig91YakujoGTjceOwco7iNFuzC5ak',
  },
  {
    id: 2,
    token:
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJPbmxpbmUgSldUIEJ1aWxkZXIiLCJpYXQiOjE3NjQ2ODExMTEsImV4cCI6MTc5NjIxNzExMSwiYXVkIjoid3d3LmV4YW1wbGUuY29tIiwic3ViIjoianJvY2tldEBleGFtcGxlLmNvbSIsIm5hbWUiOiJCb2IiLCJyb2xlIjoidXNlciJ9.gZXJKWDZyoZVC7CU1UkoyCnnH0b8TN6BuSapGEF20xQ',
  },
  {
    id: 3,
    token:
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJPbmxpbmUgSldUIEJ1aWxkZXIiLCJpYXQiOjE3NjQ2ODExMTEsImV4cCI6MTc5NjIxNzExMSwiYXVkIjoid3d3LmV4YW1wbGUuY29tIiwic3ViIjoianJvY2tldEBleGFtcGxlLmNvbSIsIm5hbWUiOiJDaGFybGllIiwicm9sZSI6InVzZXIifQ.5xWoYk3T9f6G7fY6_In3Jl38pXfDdNvOJMN_igKwnMo',
  },
];

export const users = [
  {
    id: 1,
    name: 'Alice',
    role: Role.Admin,
  },
  {
    id: 2,
    name: 'Bob',
    role: Role.User,
  },
  {
    id: 3,
    name: 'Charlie',
    role: Role.User,
  },
] satisfies UserDto[];

export const posts = [
  { id: 1, title: 'First Post', content: 'Hello World', authorId: 1 },
  { id: 2, title: 'Second Post', content: 'Another Post', authorId: 2 },
  { id: 3, title: 'Third Post', content: 'More Content', authorId: 1 },
  { id: 4, title: 'Fourth Post', content: 'Last Post', authorId: 2 },
] satisfies PostDto[];
