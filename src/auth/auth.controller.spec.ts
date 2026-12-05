import { toPublicUserProfile } from './public-user-profile';
import type { UsuarioEntity } from 'src/usuarios/entities/usuario.entity';

describe('toPublicUserProfile', () => {
  it('returns only public user fields', () => {
    const usuario = Object.assign({} as UsuarioEntity, {
      id: 7,
      nombre: 'Ana',
      email: 'ana@example.com',
      activo: true,
      rolId: 2,
      password: 'password-hash',
      otpCode: 'otp-hash',
      otpExpiresAt: new Date(),
      otpAttempts: 1,
      resetPasswordCode: 'reset-hash',
      resetPasswordExpiresAt: new Date(),
      resetPasswordAttempts: 1,
    });

    expect(toPublicUserProfile(usuario)).toEqual({
      id: 7,
      nombre: 'Ana',
      email: 'ana@example.com',
      activo: true,
      rolId: 2,
    });
  });
});
