import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class SolicitarOtpDto {
  @ApiProperty({
    description: 'Correo electrónico de una cuenta registrada y activa',
    example: 'ana@example.com',
    format: 'email',
  })
  @IsEmail()
  @IsNotEmpty()
  email!: string;
}
