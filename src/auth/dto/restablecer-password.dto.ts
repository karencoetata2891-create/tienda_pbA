import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
  MinLength,
} from 'class-validator';

export class RestablecerPasswordDto {
  @ApiProperty({
    description: 'Correo electrónico registrado',
    example: 'usuario@gmail.com',
  })
  @IsEmail({}, { message: 'Ingresa un correo válido' })
  @IsNotEmpty()
  email!: string;

  @ApiProperty({
    description: 'Código OTP de seis dígitos',
    example: '123456',
  })
  @IsString()
  @Length(6, 6, {
    message: 'El código debe tener exactamente 6 dígitos',
  })
  @Matches(/^\d{6}$/, {
    message: 'El código debe contener únicamente números',
  })
  otpCode!: string;

  @ApiProperty({
    description: 'Nueva contraseña del usuario',
    example: 'NuevaClaveSegura2026!',
    minLength: 8,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8, {
    message: 'La contraseña debe tener mínimo 8 caracteres',
  })
  nuevaPassword!: string;
}
