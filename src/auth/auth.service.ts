import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RegisterDto } from './dto/register.dto';
import { UsuariosService } from 'src/usuarios/usuarios.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { MailService } from 'src/mail/mail.service';
import { SolicitarOtpDto } from './dto/solicitar-dto';
import { createHmac, randomInt } from 'node:crypto';
import { LoginOtpDto } from './dto/login-otp.dto';
import { SolicitarResetPasswordDto } from './dto/solicitar-reset-password.dto';
import { RestablecerPasswordDto } from './dto/restablecer-password.dto';
import { toPublicUserProfile } from './public-user-profile';

const OTP_EXPIRATION_MS = 10 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;

@Injectable()
export class AuthService {
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
    private readonly configService: ConfigService,
  ) {}

  // =====================================
  // REGISTRO DE USUARIOS
  // =====================================

  async register(registerDto: RegisterDto) {
    const saltRounds = 10;

    const hashedPassword = await bcrypt.hash(registerDto.password, saltRounds);

    const newUser = await this.usuariosService.createPublicUsuario({
      nombre: registerDto.nombre,
      email: registerDto.email,
      password: hashedPassword,
    });

    return {
      message: 'Usuario registrado exitosamente',
      user: toPublicUserProfile(newUser),
    };
  }

  // =====================================
  // INICIO DE SESIÓN CON CONTRASEÑA
  // =====================================

  async login(loginDto: LoginDto) {
    const usuario = await this.usuariosService.findByEmail(
      loginDto.email,
      true,
    );

    if (!usuario) {
      throw new UnauthorizedException(
        'Credenciales invalidas el correo no existe',
      );
    }

    if (!usuario.activo) {
      throw new UnauthorizedException(
        'La cuenta del usuario no se encuentra activa',
      );
    }

    const passwordValido = await bcrypt.compare(
      loginDto.password,
      usuario.password,
    );

    if (!passwordValido) {
      throw new UnauthorizedException(
        'Credenciales invalidas la contraseña es incorrecta',
      );
    }

    return {
      message: 'Inicio de Sesion exitoso',
      access_token: await this.createAccessToken(usuario),
    };
  }

  // =====================================
  // SOLICITAR OTP PARA INICIAR SESIÓN
  // =====================================

  async solicitarCodigoOtp(
    solicitarOtpDto: SolicitarOtpDto,
  ): Promise<{ message: string }> {
    const usuario = await this.usuariosService.findByEmail(
      solicitarOtpDto.email,
    );

    if (!usuario) {
      throw new UnauthorizedException(
        'El correo electrónico no está registrado',
      );
    }

    if (!usuario.activo) {
      throw new UnauthorizedException(
        'La cuenta del usuario no se encuentra activa',
      );
    }

    const otpCode = randomInt(0, 1_000_000).toString().padStart(6, '0');

    const otpCodeHash = this.hashOtpCode(otpCode);

    const otpExpiresAt = new Date(Date.now() + OTP_EXPIRATION_MS);

    const saved = await this.usuariosService.saveOtpCode(
      usuario.id,
      otpCodeHash,
      otpExpiresAt,
    );

    if (!saved) {
      throw new HttpException(
        'Ya hay un código vigente. Espera a que venza antes de solicitar otro.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    try {
      await this.mailService.sendOtpEmail(
        usuario.email,
        usuario.nombre,
        otpCode,
      );
    } catch (error) {
      await this.usuariosService.cleanOtpCode(usuario.id, otpCodeHash);
      throw error;
    }

    return {
      message:
        'Si el correo pertenece a una cuenta activa, recibirás un código OTP.',
    };
  }

  // =====================================
  // VERIFICAR OTP DE INICIO DE SESIÓN
  // =====================================

  async verificarCodigoOtp(loginOtpDto: LoginOtpDto) {
    const usuario = await this.usuariosService.findByEmail(loginOtpDto.email);

    if (!usuario || !usuario.activo) {
      throw new UnauthorizedException('Código inválido o vencido');
    }

    if (
      !usuario.otpCode ||
      !usuario.otpExpiresAt ||
      usuario.otpExpiresAt <= new Date()
    ) {
      if (usuario.otpCode) {
        await this.usuariosService.cleanOtpCode(usuario.id, usuario.otpCode);
      }

      throw new UnauthorizedException('Código inválido o vencido');
    }

    const consumed = await this.usuariosService.consumeOtpCode(
      usuario.id,
      this.hashOtpCode(loginOtpDto.otpCode),
      OTP_MAX_ATTEMPTS,
    );

    if (!consumed) {
      const attempts = await this.usuariosService.registerOtpAttempt(
        usuario.id,
        OTP_MAX_ATTEMPTS,
      );

      if (attempts >= OTP_MAX_ATTEMPTS) {
        throw new HttpException(
          'Se agotaron los intentos. Solicita un nuevo código.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }

      throw new UnauthorizedException('Código inválido o vencido');
    }

    return {
      message: 'Código verificado correctamente',
      access_token: await this.createAccessToken(usuario),
    };
  }

  // =====================================
  // SOLICITAR RECUPERACIÓN DE CONTRASEÑA
  // =====================================

  async solicitarResetPassword(
    dto: SolicitarResetPasswordDto,
  ): Promise<{ message: string }> {
    const mensaje =
      'Si el correo pertenece a una cuenta activa, recibirás un código de recuperación.';

    const usuario = await this.usuariosService.findByEmail(dto.email);

    // No revelar si el correo está registrado.
    if (!usuario || !usuario.activo) {
      return { message: mensaje };
    }

    const otpCode = randomInt(0, 1_000_000).toString().padStart(6, '0');

    // Hash exclusivo para recuperación.
    const codeHash = this.hashResetPasswordCode(otpCode);

    const expiresAt = new Date(Date.now() + OTP_EXPIRATION_MS);

    const saved = await this.usuariosService.saveResetPasswordCode(
      usuario.id,
      codeHash,
      expiresAt,
    );

    // Evitar revelar si existe un código vigente.
    if (!saved) {
      return { message: mensaje };
    }

    try {
      await this.mailService.sendResetPasswordEmail(
        usuario.email,
        usuario.nombre,
        otpCode,
      );
    } catch (error) {
      await this.usuariosService.cleanResetPasswordCode(usuario.id, codeHash);

      throw error;
    }

    return { message: mensaje };
  }

  // =====================================
  // RESTABLECER CONTRASEÑA CON OTP
  // =====================================

  async restablecerPassword(
    dto: RestablecerPasswordDto,
  ): Promise<{ message: string }> {
    const usuario = await this.usuariosService.findByEmail(dto.email);

    if (!usuario || !usuario.activo) {
      throw new UnauthorizedException('Código inválido o vencido');
    }

    const codeHash = this.hashResetPasswordCode(dto.otpCode);

    if (
      !usuario.resetPasswordCode ||
      !usuario.resetPasswordExpiresAt ||
      usuario.resetPasswordExpiresAt <= new Date()
    ) {
      if (usuario.resetPasswordCode) {
        await this.usuariosService.cleanResetPasswordCode(
          usuario.id,
          usuario.resetPasswordCode,
        );
      }

      throw new UnauthorizedException('Código inválido o vencido');
    }

    // Verificar código antes de cambiar contraseña.
    if (
      usuario.resetPasswordCode !== codeHash ||
      usuario.resetPasswordAttempts >= OTP_MAX_ATTEMPTS
    ) {
      const attempts = await this.usuariosService.registerResetPasswordAttempt(
        usuario.id,
        OTP_MAX_ATTEMPTS,
      );

      if (attempts >= OTP_MAX_ATTEMPTS) {
        throw new HttpException(
          'Se agotaron los intentos. Solicita un nuevo código.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }

      throw new UnauthorizedException('Código inválido o vencido');
    }

    // Guardar únicamente el hash de la contraseña.
    const newPasswordHash = await bcrypt.hash(dto.nuevaPassword, 10);

    const updated = await this.usuariosService.resetPassword(
      usuario.id,
      codeHash,
      newPasswordHash,
      OTP_MAX_ATTEMPTS,
    );

    if (!updated) {
      throw new UnauthorizedException('Código inválido o vencido');
    }

    return {
      message:
        'Contraseña restablecida correctamente. Ya puedes iniciar sesión con tu nueva contraseña.',
    };
  }

  // =====================================
  // FUNCIONES PRIVADAS DE SEGURIDAD
  // =====================================

  private hashOtpCode(otpCode: string): string {
    return createHmac(
      'sha256',
      this.configService.getOrThrow<string>('JWT_SECRET'),
    )
      .update(`otp:${otpCode}`)
      .digest('hex');
  }

  private hashResetPasswordCode(otpCode: string): string {
    return createHmac(
      'sha256',
      this.configService.getOrThrow<string>('JWT_SECRET'),
    )
      .update(`reset-password:${otpCode}`)
      .digest('hex');
  }

  private createAccessToken(usuario: {
    id: number;
    email: string;
    rol?: { nombre: string };
  }) {
    return this.jwtService.signAsync({
      sub: usuario.id,
      email: usuario.email,
      rol: usuario.rol?.nombre,
    });
  }
}
