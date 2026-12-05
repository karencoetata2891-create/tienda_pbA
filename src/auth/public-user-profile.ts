import type { UsuarioEntity } from 'src/usuarios/entities/usuario.entity';

export type PublicUserProfile = Pick<
  UsuarioEntity,
  'id' | 'nombre' | 'email' | 'activo' | 'rolId'
>;

export function toPublicUserProfile(
  usuario: PublicUserProfile,
): PublicUserProfile {
  return {
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    activo: usuario.activo,
    rolId: usuario.rolId,
  };
}
