import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';

import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { GetUser } from './decorators/get-user.decorator';
import { UsuarioEntity } from 'src/usuarios/entities/usuario.entity';

import {
  ApiBearerAuth,
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiTooManyRequestsResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { SolicitarOtpDto } from './dto/solicitar-dto';
import { LoginOtpDto } from './dto/login-otp.dto';
import { SolicitarResetPasswordDto } from './dto/solicitar-reset-password.dto';
import { RestablecerPasswordDto } from './dto/restablecer-password.dto';
import { toPublicUserProfile } from './public-user-profile';

@Controller('auth')
@ApiTags('Autenticación')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // =====================================
  // 1. REGISTRAR USUARIO
  // =====================================

  @Post('register')
  @ApiOperation({
    summary: 'Registrar un usuario',
    description:
      'El servidor asigna el rol Cliente. No envíes rolId; las solicitudes que lo incluyan se rechazan.',
  })
  @ApiCreatedResponse({
    description: 'Usuario registrado exitosamente',
    schema: {
      example: {
        message: 'Usuario registrado exitosamente',
        user: {
          id: 1,
          nombre: 'Ana Pérez',
          email: 'ana@example.com',
        },
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Los datos enviados no son válidos',
  })
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  // =====================================
  // 2. INICIAR SESIÓN CON CONTRASEÑA
  // =====================================

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Iniciar sesión',
  })
  @ApiOkResponse({
    description: 'Inicio de sesión exitoso',
    schema: {
      example: {
        message: 'Inicio de Sesion exitoso',
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Los datos enviados no son válidos',
  })
  @ApiUnauthorizedResponse({
    description: 'Credenciales inválidas o cuenta inactiva',
  })
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  // =====================================
  // 3. SOLICITAR OTP PARA INICIAR SESIÓN
  // =====================================

  @Post('solicitar-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Solicitar un código OTP',
    description:
      'Envía por correo un código de seis dígitos válido durante 10 minutos.',
  })
  @ApiOkResponse({
    description:
      'Solicitud procesada; el código no se incluye en la respuesta.',
    schema: {
      example: {
        message:
          'Si el correo pertenece a una cuenta activa, recibirás un código OTP.',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'El correo electrónico no tiene un formato válido',
  })
  @ApiUnauthorizedResponse({
    description: 'El correo no está registrado o la cuenta está inactiva',
  })
  @ApiTooManyRequestsResponse({
    description: 'Ya existe un código vigente para esta cuenta',
  })
  solicitarCodigoOtp(@Body() solicitarOtpDto: SolicitarOtpDto) {
    return this.authService.solicitarCodigoOtp(solicitarOtpDto);
  }

  // =====================================
  // 4. VERIFICAR OTP DE INICIO DE SESIÓN
  // =====================================

  @Post('verificar-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Verificar un código OTP',
    description:
      'Consume el código una sola vez y permite como máximo cinco intentos.',
  })
  @ApiOkResponse({
    description: 'Código verificado; se devuelve un token de acceso.',
    schema: {
      example: {
        message: 'Código verificado correctamente',
        access_token: '******',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'El correo o el código no tienen un formato válido',
  })
  @ApiUnauthorizedResponse({
    description: 'Código incorrecto, vencido o ya utilizado',
  })
  @ApiTooManyRequestsResponse({
    description: 'Se agotaron los intentos; solicita otro código',
  })
  verificarCodigoOtp(@Body() loginOtpDto: LoginOtpDto) {
    return this.authService.verificarCodigoOtp(loginOtpDto);
  }

  // =====================================
  // 5. SOLICITAR RECUPERACIÓN DE CONTRASEÑA
  // =====================================

  @Post('solicitar-reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Solicitar código OTP para recuperar contraseña',
    description:
      'Envía un código de seis dígitos al correo registrado. ' +
      'El código vence después de 10 minutos y se utiliza ' +
      'una plantilla de correo personalizada.',
  })
  @ApiOkResponse({
    description: 'Solicitud de recuperación procesada correctamente',
    schema: {
      example: {
        message:
          'Si el correo pertenece a una cuenta activa, recibirás un código de recuperación.',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'El correo electrónico no tiene un formato válido',
  })
  solicitarResetPassword(@Body() dto: SolicitarResetPasswordDto) {
    return this.authService.solicitarResetPassword(dto);
  }

  // =====================================
  // 6. RESTABLECER CONTRASEÑA CON OTP
  // =====================================

  @Post('restablecer-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Restablecer contraseña utilizando un código OTP',
    description:
      'Verifica el código enviado por correo y cambia ' +
      'la contraseña del usuario. El código es de un solo ' +
      'uso y se permiten como máximo cinco intentos.',
  })
  @ApiOkResponse({
    description: 'Contraseña restablecida correctamente',
    schema: {
      example: {
        message:
          'Contraseña restablecida correctamente. Ya puedes iniciar sesión con tu nueva contraseña.',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Correo, código OTP o contraseña con formato inválido',
  })
  @ApiUnauthorizedResponse({
    description: 'Código incorrecto, vencido, utilizado o cuenta inactiva',
  })
  @ApiTooManyRequestsResponse({
    description: 'Se agotaron los intentos de recuperación',
  })
  restablecerPassword(@Body() dto: RestablecerPasswordDto) {
    return this.authService.restablecerPassword(dto);
  }

  // =====================================
  // 7. CONSULTAR PERFIL AUTENTICADO
  // =====================================

  @Get('perfil')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('bearer')
  @ApiOperation({
    summary: 'Obtener el perfil del usuario autenticado',
  })
  @ApiOkResponse({
    description: 'Perfil del usuario obtenido con éxito',
    schema: {
      example: {
        message: 'Perfil del usuario obtenido con exito',
        usuario: {
          id: 1,
          nombre: 'Ana Pérez',
          email: 'ana@example.com',
          activo: true,
          rolId: 1,
        },
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Token ausente, inválido o expirado',
  })
  getPerfil(@GetUser() usuario: UsuarioEntity) {
    return {
      message: 'Perfil del usuario obtenido con exito',
      usuario: toPublicUserProfile(usuario),
    };
  }
}
