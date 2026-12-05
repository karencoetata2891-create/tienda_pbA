import { RolEntity } from '../../rol/entities/rol.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('usuarios')
export class UsuarioEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  nombre!: string;

  @Column({
    type: 'varchar',
    length: 150,
    unique: true,
    nullable: false,
  })
  email!: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
    select: false,
  })
  password!: string;

  @Column({
    type: 'boolean',
    default: true,
  })
  activo!: boolean;

  @Column()
  rolId!: number;

  // =====================================
  // OTP PARA INICIAR SESIÓN
  // =====================================

  // Código OTP protegido mediante hash
  @Column({
    type: 'varchar',
    length: 64,
    nullable: true,
  })
  otpCode!: string | null;

  // Fecha de vencimiento del OTP
  @Column({
    type: 'datetime',
    nullable: true,
  })
  otpExpiresAt!: Date | null;

  // Intentos de verificación del OTP
  @Column({
    type: 'tinyint',
    unsigned: true,
    default: 0,
  })
  otpAttempts!: number;

  // =====================================
  // OTP PARA RECUPERAR CONTRASEÑA
  // =====================================

  // Hash del código de recuperación
  @Column({
    type: 'varchar',
    length: 64,
    nullable: true,
  })
  resetPasswordCode!: string | null;

  // Fecha de vencimiento del código
  @Column({
    type: 'datetime',
    nullable: true,
  })
  resetPasswordExpiresAt!: Date | null;

  // Intentos para recuperar contraseña
  @Column({
    type: 'tinyint',
    unsigned: true,
    default: 0,
  })
  resetPasswordAttempts!: number;

  // =====================================
  // FECHAS DEL USUARIO
  // =====================================

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  // =====================================
  // RELACIÓN ENTRE USUARIO Y ROL
  // =====================================

  @ManyToOne(() => RolEntity, (rol) => rol.usuarios, {
    eager: true,
    onDelete: 'RESTRICT',
  })
  rol!: RolEntity;
}
