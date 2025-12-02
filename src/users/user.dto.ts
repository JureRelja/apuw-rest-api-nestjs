import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../role.enum';

export class UserDto {
  @ApiProperty({ description: 'The unique identifier of the user' })
  id: number;

  @ApiProperty({ description: 'The name of the user' })
  name: string;

  @ApiProperty({ description: 'The role of the user', enum: Role })
  role: Role;
}
