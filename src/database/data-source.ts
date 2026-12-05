import { Categoria } from 'src/categorias/entities/categoria.entity';
import { Producto } from 'src/productos/entities/producto.entity';
import { RolEntity } from 'src/rol/entities/rol.entity';
import { UsuarioEntity } from 'src/usuarios/entities/usuario.entity';
import { DataSource } from 'typeorm';
import { AddUserOtpAndPasswordRecoveryColumns20261205133122 } from './migrations/20261205133122-AddUserOtpAndPasswordRecoveryColumns';

function getRequiredEnvironmentVariable(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const port = Number(getRequiredEnvironmentVariable('DB_PORT'));
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('DB_PORT must be a valid TCP port');
}

export default new DataSource({
  type: 'mysql',
  host: getRequiredEnvironmentVariable('DB_HOST'),
  port,
  username: getRequiredEnvironmentVariable('DB_USERNAME'),
  password: getRequiredEnvironmentVariable('DB_PASSWORD'),
  database: getRequiredEnvironmentVariable('DB_NAME'),
  entities: [Categoria, Producto, RolEntity, UsuarioEntity],
  migrations: [AddUserOtpAndPasswordRecoveryColumns20261205133122],
  synchronize: false,
  logging: false,
});
