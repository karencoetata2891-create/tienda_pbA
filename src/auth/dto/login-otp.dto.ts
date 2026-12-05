import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Matches } from 'class-validator';

export class LoginOtpDto {
  @ApiProperty({
    description: 'Correo electrónico de la cuenta que solicitó el código',
    example: 'ana@example.com',
    format: 'email',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    description: 'Código de seis dígitos recibido por correo',
    example: '042781',
    pattern: '^\\d{6}$',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{6}$/)
  otpCode!: string;
}
