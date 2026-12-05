import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { RolService } from '../rol/rol.service';
import { InjectRepository } from '@nestjs/typeorm';
import { UsuarioEntity } from './entities/usuario.entity';
import { Repository } from 'typeorm';
import type { RolEntity } from '../rol/entities/rol.entity';

const PUBLIC_REGISTRATION_ROLE_NAME = 'Cliente';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(UsuarioEntity)
    private readonly usuarioRepository: Repository<UsuarioEntity>,
    private readonly rolService: RolService,
  ) {}

  // Buscar usuario por ID
  async findOne(id: number): Promise<UsuarioEntity | null> {
    return this.usuarioRepository.findOne({
      where: { id },
    });
  }

  // Buscar usuario por correo
  async findByEmail(
    email: string,
    includePassword = false,
  ): Promise<UsuarioEntity | null> {
    const query = this.usuarioRepository
      .createQueryBuilder('usuario')
      .leftJoinAndSelect('usuario.rol', 'rol')
      .where('usuario.email = :email', { email });

    if (includePassword) {
      query.addSelect('usuario.password');
    }

    return query.getOne();
  }

  // Registrar usuario
  async createUsuario(createUserDto: CreateUserDto) {
    const rol = await this.rolService.findOne(createUserDto.rolId);
    return this.createUsuarioConRol(createUserDto, rol);
  }

  async createPublicUsuario(
    createUserDto: Pick<CreateUserDto, 'nombre' | 'email' | 'password'>,
  ) {
    const rol = await this.rolService.findByName(
      PUBLIC_REGISTRATION_ROLE_NAME,
    );
    return this.createUsuarioConRol(createUserDto, rol);
  }

  private async createUsuarioConRol(
    createUserDto: Pick<CreateUserDto, 'nombre' | 'email' | 'password'>,
    rol: RolEntity,
  ) {
    const existe = await this.findByEmail(createUserDto.email);

    if (existe) {
      throw new BadRequestException('El correo electrónico ya está registrado');
    }

    const usuario = this.usuarioRepository.create({
      nombre: createUserDto.nombre,
      email: createUserDto.email,
      password: createUserDto.password,
      rolId: rol.id,
      rol,
    });

    const guardado = await this.usuarioRepository.save(usuario);

    const { password, ...usuarioSinPassword } = guardado;
    void password;

    return usuarioSinPassword;
  }

  // ==============================
  // AUTENTICACIÓN OTP
  // ==============================

  // Guardar código OTP
  async saveOtpCode(
    usuarioId: number,
    otpCode: string,
    otpExpiresAt: Date,
  ): Promise<boolean> {
    const result = await this.usuarioRepository
      .createQueryBuilder()
      .update(UsuarioEntity)
      .set({
        otpCode,
        otpExpiresAt,
        otpAttempts: 0,
      })
      .where('id = :usuarioId', { usuarioId })
      .andWhere(
        '(otpCode IS NULL OR otpExpiresAt IS NULL OR otpExpiresAt <= :now)',
        { now: new Date() },
      )
      .execute();

    return (result.affected ?? 0) > 0;
  }

  // Consumir OTP válido una sola vez
  async consumeOtpCode(
    usuarioId: number,
    otpCodeHash: string,
    maxAttempts: number,
  ): Promise<boolean> {
    const result = await this.usuarioRepository
      .createQueryBuilder()
      .update(UsuarioEntity)
      .set({
        otpCode: null,
        otpExpiresAt: null,
        otpAttempts: 0,
      })
      .where('id = :usuarioId', { usuarioId })
      .andWhere('otpCode = :otpCodeHash', {
        otpCodeHash,
      })
      .andWhere('otpExpiresAt > :now', {
        now: new Date(),
      })
      .andWhere('otpAttempts < :maxAttempts', {
        maxAttempts,
      })
      .execute();

    return (result.affected ?? 0) > 0;
  }

  // Registrar intento incorrecto de OTP
  async registerOtpAttempt(
    usuarioId: number,
    maxAttempts: number,
  ): Promise<number> {
    const result = await this.usuarioRepository
      .createQueryBuilder()
      .update(UsuarioEntity)
      .set({
        otpAttempts: () => 'otpAttempts + 1',
      })
      .where('id = :usuarioId', { usuarioId })
      .andWhere('otpCode IS NOT NULL')
      .andWhere('otpExpiresAt > :now', {
        now: new Date(),
      })
      .andWhere('otpAttempts < :maxAttempts', {
        maxAttempts,
      })
      .execute();

    if (!(result.affected ?? 0)) {
      return 0;
    }

    const usuario = await this.findOne(usuarioId);
    const attempts = usuario?.otpAttempts ?? maxAttempts;

    if (attempts >= maxAttempts && usuario?.otpCode) {
      await this.cleanOtpCode(usuarioId, usuario.otpCode);
    }

    return attempts;
  }

  // Eliminar OTP utilizado o vencido
  async cleanOtpCode(usuarioId: number, otpCodeHash: string): Promise<void> {
    await this.usuarioRepository
      .createQueryBuilder()
      .update(UsuarioEntity)
      .set({
        otpCode: null,
        otpExpiresAt: null,
        otpAttempts: 0,
      })
      .where('id = :usuarioId', { usuarioId })
      .andWhere('otpCode = :otpCodeHash', {
        otpCodeHash,
      })
      .execute();
  }

  // ==============================
  // RECUPERACIÓN DE CONTRASEÑA
  // ==============================

  // Guardar código de recuperación
  async saveResetPasswordCode(
    usuarioId: number,
    codeHash: string,
    expiresAt: Date,
  ): Promise<boolean> {
    const result = await this.usuarioRepository
      .createQueryBuilder()
      .update(UsuarioEntity)
      .set({
        resetPasswordCode: codeHash,
        resetPasswordExpiresAt: expiresAt,
        resetPasswordAttempts: 0,
      })
      .where('id = :usuarioId', { usuarioId })
      .andWhere(
        '(resetPasswordCode IS NULL OR resetPasswordExpiresAt IS NULL OR resetPasswordExpiresAt <= :now)',
        { now: new Date() },
      )
      .execute();

    return (result.affected ?? 0) > 0;
  }

  // Consultar el código de recuperación
  async findResetPasswordData(
    usuarioId: number,
  ): Promise<UsuarioEntity | null> {
    return this.usuarioRepository.findOne({
      where: { id: usuarioId },
    });
  }

  // Registrar intento incorrecto de recuperación
  async registerResetPasswordAttempt(
    usuarioId: number,
    maxAttempts: number,
  ): Promise<number> {
    const result = await this.usuarioRepository
      .createQueryBuilder()
      .update(UsuarioEntity)
      .set({
        resetPasswordAttempts: () => 'resetPasswordAttempts + 1',
      })
      .where('id = :usuarioId', { usuarioId })
      .andWhere('resetPasswordCode IS NOT NULL')
      .andWhere('resetPasswordExpiresAt > :now', {
        now: new Date(),
      })
      .andWhere('resetPasswordAttempts < :maxAttempts', { maxAttempts })
      .execute();

    if (!(result.affected ?? 0)) {
      return 0;
    }

    const usuario = await this.findOne(usuarioId);
    const attempts = usuario?.resetPasswordAttempts ?? maxAttempts;

    if (attempts >= maxAttempts && usuario?.resetPasswordCode) {
      await this.cleanResetPasswordCode(usuarioId, usuario.resetPasswordCode);
    }

    return attempts;
  }

  // Eliminar código de recuperación
  async cleanResetPasswordCode(
    usuarioId: number,
    codeHash: string,
  ): Promise<void> {
    await this.usuarioRepository
      .createQueryBuilder()
      .update(UsuarioEntity)
      .set({
        resetPasswordCode: null,
        resetPasswordExpiresAt: null,
        resetPasswordAttempts: 0,
      })
      .where('id = :usuarioId', { usuarioId })
      .andWhere('resetPasswordCode = :codeHash', {
        codeHash,
      })
      .execute();
  }

  // Cambiar contraseña y consumir el código
  // en una única operación de base de datos
  async resetPassword(
    usuarioId: number,
    codeHash: string,
    newPasswordHash: string,
    maxAttempts: number,
  ): Promise<boolean> {
    const result = await this.usuarioRepository
      .createQueryBuilder()
      .update(UsuarioEntity)
      .set({
        password: newPasswordHash,
        resetPasswordCode: null,
        resetPasswordExpiresAt: null,
        resetPasswordAttempts: 0,
      })
      .where('id = :usuarioId', { usuarioId })
      .andWhere('activo = :activo', { activo: true })
      .andWhere('resetPasswordCode = :codeHash', {
        codeHash,
      })
      .andWhere('resetPasswordExpiresAt > :now', {
        now: new Date(),
      })
      .andWhere('resetPasswordAttempts < :maxAttempts', { maxAttempts })
      .execute();

    return (result.affected ?? 0) > 0;
  }
}
