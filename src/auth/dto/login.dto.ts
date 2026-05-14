import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'my_arcgis_username',
    description: 'ArcGIS Online username',
  })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({
    example: 'my_arcgis_password',
    description: 'ArcGIS Online password',
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}
