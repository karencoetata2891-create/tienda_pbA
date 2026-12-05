<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Correo OTP y prueba en Swagger

1. Si no tienes `.env`, copia `.env.example` y completa los datos de la base de datos. Si ya existe, conserva su configuración.
2. Define `JWT_SECRET` en `.env` con un valor aleatorio, privado y exclusivo para este entorno. No uses el texto de ejemplo como secreto ni compartas o subas `.env`.
3. Para Gmail, activa la verificación en dos pasos y crea una contraseña de aplicación. En `.env`, configura `MAIL_HOST=smtp.gmail.com`, `MAIL_PORT=465`, `MAIL_USER` con tu dirección de Gmail, `MAIL_PASS` con esa contraseña de aplicación y `MAIL_FROM` con la dirección remitente. No compartas ni subas `.env`.
4. Ejecuta `npm install` y `npm run start:dev`. Abre `http://localhost:3000/api/docs`.
5. En **Autenticación**, ejecuta `POST /api/auth/solicitar-otp` con `{"email":"tu-cuenta@gmail.com"}`. Revisa la bandeja de entrada y el correo no deseado.
6. Ejecuta `POST /api/auth/verificar-otp` con el mismo correo y el código de seis dígitos del mensaje. La respuesta correcta contiene el token de acceso; el código no se puede volver a usar.

El código vence en 10 minutos y se permiten cinco intentos de verificación. La aplicación requiere las columnas OTP y recuperación definidas en `UsuarioEntity`. No habilites la sincronización automática en producción.

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

### Render con MySQL en Railway

Configura estas variables en el servicio de Render, usando los valores de conexión de Railway sin guardarlos en el repositorio:

- `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD` y `DB_NAME`: conexión MySQL de Railway. Para Render usa el host y puerto públicos de Railway.
- `JWT_SECRET`: secreto aleatorio y exclusivo para el entorno.
- `JWT_EXPIRES_IN`: opcional; por defecto, los tokens duran una hora.
- `DB_SYNC=false`: mantenlo así en producción; el esquema se actualiza mediante migraciones revisadas.
- `MAIL_USER` y `MAIL_PASS`: requeridas para enviar correo. `MAIL_HOST` y `MAIL_PORT` tienen valores predeterminados; `MAIL_FROM` usa `MAIL_USER` si no se define.
- `DB_LOGGING`: opcional; por defecto queda desactivado.

Render suministra `PORT` al servicio. La aplicación lo utiliza y escucha en `0.0.0.0`; no configures un puerto fijo para el proceso.

No subas `.env`. El archivo `.env.example` contiene solo nombres y valores de ejemplo.

`POST /api/auth/register` asigna el rol `Cliente` por nombre desde la base de datos. No envíes `rolId`; las solicitudes que lo incluyan se rechazan. El registro no usa un ID de rol fijo.

### Migración de OTP y recuperación

La migración `AddUserOtpAndPasswordRecoveryColumns20261205133122` agrega solamente las columnas ausentes, amplía los campos de hash OTP a 64 caracteres sin truncarlos y falla ante tipos de columna incompatibles. No elimina tablas, columnas ni datos. `down` está bloqueado intencionalmente para evitar una reversión destructiva.

Antes de aplicarla:

1. Revisa y respalda la base de datos.
2. Conecta una consola SQL a la base correcta y valida el esquema actual:

   ```sql
   SELECT COLUMN_NAME, DATA_TYPE, COLUMN_TYPE, CHARACTER_MAXIMUM_LENGTH,
          IS_NULLABLE, COLUMN_DEFAULT
   FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'usuarios'
     AND COLUMN_NAME IN (
       'otpCode', 'otpExpiresAt', 'otpAttempts',
       'resetPasswordCode', 'resetPasswordExpiresAt', 'resetPasswordAttempts'
     )
   ORDER BY COLUMN_NAME;
   ```

3. En un entorno local con las variables `DB_*` apuntando a la base que revisaste, ejecuta `npm ci`, `npm run build` y luego `npm run migration:run`. El DataSource de migración fuerza `synchronize=false` y no carga `.env`; no se ejecuta al iniciar el servicio web.
4. Vuelve a ejecutar la consulta de validación. Confirma los seis campos, sus tipos, longitudes y defaults antes de desplegar.

No ejecutes la migración contra Railway hasta revisar el resultado de la consulta y confirmar explícitamente la base objetivo.

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
