import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class SolicitarResetPasswordDto {
  @ApiProperty({
    description: 'Correo electrónico de la cuenta',
    example: 'usuario@gmail.com',
  })
  @IsEmail({}, { message: 'Ingresa un correo electrónico válido' })
  @IsNotEmpty({ message: 'El correo es obligatorio' })
  email!: string;
}
