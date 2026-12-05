import type { Repository } from 'typeorm';
import { RolService } from '../rol/rol.service';
import type { RolEntity } from '../rol/entities/rol.entity';
import { UsuarioEntity } from './entities/usuario.entity';
import { UsuariosService } from './usuarios.service';

jest.mock('@nestjs/typeorm', () => ({
  InjectRepository: () => () => undefined,
}));

describe('UsuariosService public registration', () => {
  function createService(role: { id: number; nombre: string } | null) {
    const roleQuery = {
      where: jest.fn().mockReturnThis(),
      getOne: jest.fn().mockResolvedValue(role),
    };
    const roleRepository = {
      createQueryBuilder: jest.fn().mockReturnValue(roleQuery),
    } as unknown as Repository<RolEntity>;
    const usuarioQuery = {
      leftJoinAndSelect: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      getOne: jest.fn().mockResolvedValue(null),
    };
    const usuarioRepository = {
      createQueryBuilder: jest.fn().mockReturnValue(usuarioQuery),
      create: jest.fn((usuario) => usuario),
      save: jest.fn(async (usuario) => ({
        ...usuario,
        id: 8,
        activo: true,
        rolId: usuario.rol.id,
      })),
    } as unknown as Repository<UsuarioEntity>;

    return {
      service: new UsuariosService(
        usuarioRepository,
        new RolService(roleRepository),
      ),
      roleQuery,
      usuarioRepository,
    };
  }

  it('ignores a client-supplied admin role and assigns the database Cliente role', async () => {
    const cliente = { id: 42, nombre: 'Cliente' };
    const { service, roleQuery, usuarioRepository } = createService(cliente);
    const registration = {
      nombre: 'Ana',
      email: 'ana@example.com',
      password: 'hashed-password',
      rolId: 1,
    };

    const user = await service.createPublicUsuario(registration);

    expect(roleQuery.where).toHaveBeenCalledWith('rol.nombre = :name', {
      name: 'Cliente',
    });
    expect(usuarioRepository.create).toHaveBeenCalledWith({
      nombre: registration.nombre,
      email: registration.email,
      password: registration.password,
      rolId: cliente.id,
      rol: cliente,
    });
    expect(user.rolId).toBe(cliente.id);
    expect(user.rol.nombre).toBe('Cliente');
    expect(user).not.toHaveProperty('password');
  });

  it('does not create a user when Cliente is missing', async () => {
    const { service, usuarioRepository } = createService(null);

    await expect(
      service.createPublicUsuario({
        nombre: 'Ana',
        email: 'ana@example.com',
        password: 'hashed-password',
      }),
    ).rejects.toThrow('El rol "Cliente" no está configurado');

    expect(usuarioRepository.create).not.toHaveBeenCalled();
    expect(usuarioRepository.save).not.toHaveBeenCalled();
  });
});
