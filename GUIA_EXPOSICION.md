# ORDEN EXACTO DE MI EXPOSICIÓN

Sigue los pasos del 1 al 25. Cada enlace abre el archivo y salta a la primera línea del código; si hace falta, usa **Ctrl+G** para seleccionar el rango completo. Los estados corresponden a Git: 🟠 **M = MODIFICADO**, 🟢 **N = NUEVO**, ⚪ **C = CONTEXTO** (no está marcado como cambiado).

| NÚMERO | ARCHIVO | ESTADO |
|---:|---|---|
| 1 | [src\main.ts](./src/main.ts#L7) | ⚪ C |
| 2 | [src\app.module.ts](./src/app.module.ts#L1) | ⚪ C |
| 3 | [src\auth\auth.module.ts](./src/auth/auth.module.ts#L12) | ⚪ C |
| 4 | [src\auth\dto\solicitar-dto.ts](./src/auth/dto/solicitar-dto.ts#L1) | 🟠 M |
| 5 | [src\auth\auth.controller.ts](./src/auth/auth.controller.ts#L100) | 🟠 M |
| 6 | [src\auth\auth.service.ts](./src/auth/auth.service.ts#L95) | 🟠 M |
| 7 | [src\usuarios\entities\usuario.entity.ts](./src/usuarios/entities/usuario.entity.ts#L49) | 🟠 M |
| 8 | [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L74) | 🟠 M |
| 9 | [src\mail\mail.module.ts](./src/mail/mail.module.ts#L1) | 🟠 M |
| 10 | [src\mail\mail.service.ts](./src/mail/mail.service.ts#L80) | 🟠 M |
| 11 | [src\mail\template\otp.hbs](./src/mail/template/otp.hbs#L24) | ⚪ C |
| 12 | [src\auth\dto\login-otp.dto.ts](./src/auth/dto/login-otp.dto.ts#L1) | 🟠 M |
| 13 | [src\auth\auth.service.ts](./src/auth/auth.service.ts#L154) | 🟠 M |
| 14 | [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L98) | 🟠 M |
| 15 | [src\auth\dto\solicitar-reset-password.dto.ts](./src/auth/dto/solicitar-reset-password.dto.ts#L1) | 🟢 N |
| 16 | [src\auth\auth.controller.ts](./src/auth/auth.controller.ts#L167) | 🟠 M |
| 17 | [src\auth\auth.service.ts](./src/auth/auth.service.ts#L205) | 🟠 M |
| 18 | [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L183) | 🟠 M |
| 19 | [src\mail\mail.service.ts](./src/mail/mail.service.ts#L97) | 🟠 M |
| 20 | [src\mail\template\reset-password.hbs](./src/mail/template/reset-password.hbs#L33) | 🟢 N |
| 21 | [src\auth\dto\restablecer-password.dto.ts](./src/auth/dto/restablecer-password.dto.ts#L11) | 🟢 N |
| 22 | [src\auth\auth.controller.ts](./src/auth/auth.controller.ts#L196) | 🟠 M |
| 23 | [src\auth\auth.service.ts](./src/auth/auth.service.ts#L255) | 🟠 M |
| 24 | [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L270) | 🟠 M |
| 25 | [README.md](./README.md#L47) | 🟠 M |

---

## GUION: QUÉ ABRIR Y QUÉ DECIR

### PASO 1 — Inicio del servidor

**Archivo:** [src\main.ts](./src/main.ts#L7)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\main.ts`  
**Estado:** ⚪ C — CONTEXTO  
**Código que selecciono:** `bootstrap()`, validación global y Swagger, líneas **7–34**.  
**Lo que digo:** “Este archivo pone en marcha el servidor. También activa la validación de los datos y deja disponible la documentación de la API.”  
**Después abro:** [src\app.module.ts](./src/app.module.ts#L1).

### PASO 2 — Módulos de la aplicación

**Archivo:** [src\app.module.ts](./src/app.module.ts#L1)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\app.module.ts`  
**Estado:** ⚪ C — CONTEXTO  
**Código que selecciono:** imports y clase `AppModule`, líneas **1–22**.  
**Lo que digo:** “Aquí se conectan los módulos principales, como autenticación, usuarios, correo y base de datos.”  
**Después abro:** [src\auth\auth.module.ts](./src/auth/auth.module.ts#L12).

### PASO 3 — Módulo de autenticación

**Archivo:** [src\auth\auth.module.ts](./src/auth/auth.module.ts#L12)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\auth.module.ts`  
**Estado:** ⚪ C — CONTEXTO  
**Código que selecciono:** configuración `@Module`, líneas **12–30**.  
**Lo que digo:** “Este módulo conecta las rutas de autenticación con el servicio que ejecuta sus reglas.”  
**Después abro:** [src\auth\dto\solicitar-dto.ts](./src/auth/dto/solicitar-dto.ts#L1).

### PASO 4 — Validar el correo de solicitud OTP

**Archivo:** [src\auth\dto\solicitar-dto.ts](./src/auth/dto/solicitar-dto.ts#L1)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\dto\solicitar-dto.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** clase `SolicitarOtpDto`, líneas **1–13**.  
**Lo que digo:** “Antes de enviar un código, comprobamos que el correo exista en la solicitud y tenga un formato válido.”  
**Después abro:** [src\auth\auth.controller.ts](./src/auth/auth.controller.ts#L100).

### PASO 5 — Ruta que pide el OTP

**Archivo:** [src\auth\auth.controller.ts](./src/auth/auth.controller.ts#L100)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\auth.controller.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** endpoint `POST solicitar-otp`, líneas **100–126**.  
**Lo que digo:** “Esta es la dirección de la API para pedir un código. El controlador recibe el correo y delega el trabajo al servicio.”  
**Después abro:** [src\auth\auth.service.ts](./src/auth/auth.service.ts#L95).

### PASO 6 — Generar y proteger el OTP

**Archivo:** [src\auth\auth.service.ts](./src/auth/auth.service.ts#L95)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\auth.service.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** método `solicitarCodigoOtp()`, líneas **95–150**; generación en **113–118**. El hash está en **325–332**.  
**Lo que digo:** “El servicio crea un código de seis números y define cuándo vence. Guarda una versión protegida del código y después inicia el envío por correo.”  
**Después abro:** [src\usuarios\entities\usuario.entity.ts](./src/usuarios/entities/usuario.entity.ts#L49).

### PASO 7 — Datos OTP asociados al usuario

**Archivo:** [src\usuarios\entities\usuario.entity.ts](./src/usuarios/entities/usuario.entity.ts#L49)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\usuarios\entities\usuario.entity.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** campos `otpCode`, `otpExpiresAt` y `otpAttempts`, líneas **49–73**.  
**Lo que digo:** “La entidad define los datos que necesitamos para el OTP: el código protegido, su vencimiento y el contador de intentos.”  
**Después abro:** [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L74).

### PASO 8 — Guardar el OTP

**Archivo:** [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L74)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\usuarios\usuarios.service.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** método `saveOtpCode()`, líneas **74–95**.  
**Lo que digo:** “Aquí se guarda el código protegido y su fecha de vencimiento. Si todavía hay un código vigente, no se reemplaza.”  
**Después abro:** [src\mail\mail.module.ts](./src/mail/mail.module.ts#L1).

### PASO 9 — Conectar el servicio de correo

**Archivo:** [src\mail\mail.module.ts](./src/mail/mail.module.ts#L1)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\mail\mail.module.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** configuración del módulo, líneas **1–10**.  
**Lo que digo:** “Este módulo registra el servicio de correo para que autenticación pueda solicitar el envío de mensajes.”  
**Después abro:** [src\mail\mail.service.ts](./src/mail/mail.service.ts#L80).

### PASO 10 — Enviar el correo OTP

**Archivo:** [src\mail\mail.service.ts](./src/mail/mail.service.ts#L80)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\mail\mail.service.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** `sendOtpEmail()`, líneas **80–95**; envío de plantilla en **36–78**.  
**Lo que digo:** “El servicio coloca el nombre y el código en una plantilla y envía el mensaje. Así el contenido del correo queda separado de la lógica de autenticación.”  
**Después abro:** [src\mail\template\otp.hbs](./src/mail/template/otp.hbs#L24).

### PASO 11 — Plantilla del OTP de inicio

**Archivo:** [src\mail\template\otp.hbs](./src/mail/template/otp.hbs#L24)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\mail\template\otp.hbs`  
**Estado:** ⚪ C — CONTEXTO  
**Código que selecciono:** mensaje y variable `{{otpCode}}`, líneas **24–39**.  
**Lo que digo:** “Esta es la apariencia del correo que recibe el usuario. La plantilla muestra el código y recuerda que no debe compartirlo.”  
**Después abro:** [src\auth\dto\login-otp.dto.ts](./src/auth/dto/login-otp.dto.ts#L1).

### PASO 12 — Validar el código recibido

**Archivo:** [src\auth\dto\login-otp.dto.ts](./src/auth/dto/login-otp.dto.ts#L1)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\dto\login-otp.dto.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** clase `LoginOtpDto`, líneas **1–22**.  
**Lo que digo:** “Antes de verificar, comprobamos que el correo tenga formato válido y que el código tenga seis números.”  
**Después abro:** [src\auth\auth.service.ts](./src/auth/auth.service.ts#L154).

### PASO 13 — Verificar el OTP

**Archivo:** [src\auth\auth.service.ts](./src/auth/auth.service.ts#L154)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\auth.service.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** método `verificarCodigoOtp()`, líneas **154–194**.  
**Lo que digo:** “El servicio comprueba que la cuenta esté activa y que el código no haya vencido. Si el código es válido, permite el acceso; si no, registra el intento fallido.”  
**Después abro:** [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L98).

### PASO 14 — Consumir el OTP y controlar intentos

**Archivo:** [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L98)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\usuarios\usuarios.service.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** `consumeOtpCode()`, líneas **98–124**; `registerOtpAttempt()`, líneas **127–159**.  
**Lo que digo:** “Cuando se acepta el código, se consume para que no se reutilice. También se limita la cantidad de intentos incorrectos.”  
**Después abro:** [src\auth\dto\solicitar-reset-password.dto.ts](./src/auth/dto/solicitar-reset-password.dto.ts#L1).

### PASO 15 — Validar el correo de recuperación

**Archivo:** [src\auth\dto\solicitar-reset-password.dto.ts](./src/auth/dto/solicitar-reset-password.dto.ts#L1)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\dto\solicitar-reset-password.dto.ts`  
**Estado:** 🟢 N — NUEVO  
**Código que selecciono:** clase `SolicitarResetPasswordDto`, líneas **1–12**.  
**Lo que digo:** “Este DTO comprueba el correo antes de comenzar la recuperación. Así la API recibe los datos con el formato esperado.”  
**Después abro:** [src\auth\auth.controller.ts](./src/auth/auth.controller.ts#L167).

### PASO 16 — Ruta para solicitar recuperación

**Archivo:** [src\auth\auth.controller.ts](./src/auth/auth.controller.ts#L167)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\auth.controller.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** endpoint `POST solicitar-reset-password`, líneas **167–188**.  
**Lo que digo:** “Esta ruta recibe el correo y le pide al servicio que inicie el proceso. La respuesta no confirma si ese correo está registrado.”  
**Después abro:** [src\auth\auth.service.ts](./src/auth/auth.service.ts#L205).

### PASO 17 — Crear el código de recuperación

**Archivo:** [src\auth\auth.service.ts](./src/auth/auth.service.ts#L205)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\auth.service.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** método `solicitarResetPassword()`, líneas **205–253**; hash de recuperación, líneas **334–341**.  
**Lo que digo:** “El servicio crea un código temporal distinto para recuperar la cuenta y lo guarda protegido. Luego solicita enviarlo al correo del usuario.”  
**Después abro:** [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L183).

### PASO 18 — Guardar y limitar el código de recuperación

**Archivo:** [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L183)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\usuarios\usuarios.service.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** `saveResetPasswordCode()`, líneas **183–204**; intentos **216–246**; limpieza **249–268**.  
**Lo que digo:** “Aquí se guarda el código con su vencimiento. Si hay demasiados intentos incorrectos, el código se elimina y hay que solicitar uno nuevo.”  
**Después abro:** [src\mail\mail.service.ts](./src/mail/mail.service.ts#L97).

### PASO 19 — Enviar el correo de recuperación

**Archivo:** [src\mail\mail.service.ts](./src/mail/mail.service.ts#L97)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\mail\mail.service.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** `sendResetPasswordEmail()`, líneas **97–113**.  
**Lo que digo:** “Este método selecciona la plantilla de recuperación y le pasa el nombre, el código y el tiempo que estará vigente.”  
**Después abro:** [src\mail\template\reset-password.hbs](./src/mail/template/reset-password.hbs#L33).

### PASO 20 — Plantilla del correo de recuperación

**Archivo:** [src\mail\template\reset-password.hbs](./src/mail/template/reset-password.hbs#L33)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\mail\template\reset-password.hbs`  
**Estado:** 🟢 N — NUEVO  
**Código que selecciono:** saludo y explicación, líneas **33–48**; código y vencimiento, **50–72**.  
**Lo que digo:** “Este correo explica para qué sirve el código y cuánto dura. También recomienda no compartirlo.”  
**Después abro:** [src\auth\dto\restablecer-password.dto.ts](./src/auth/dto/restablecer-password.dto.ts#L11).

### PASO 21 — Validar los datos para cambiar contraseña

**Archivo:** [src\auth\dto\restablecer-password.dto.ts](./src/auth/dto/restablecer-password.dto.ts#L11)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\dto\restablecer-password.dto.ts`  
**Estado:** 🟢 N — NUEVO  
**Código que selecciono:** clase `RestablecerPasswordDto`, líneas **11–46**.  
**Lo que digo:** “Antes de cambiar la contraseña, validamos el correo, el código de seis dígitos y la nueva contraseña.”  
**Después abro:** [src\auth\auth.controller.ts](./src/auth/auth.controller.ts#L196).

### PASO 22 — Ruta para restablecer contraseña

**Archivo:** [src\auth\auth.controller.ts](./src/auth/auth.controller.ts#L196)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\auth.controller.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** endpoint `POST restablecer-password`, líneas **196–224**.  
**Lo que digo:** “Esta ruta recibe el correo, el código y la nueva contraseña. Después envía esos datos al servicio para validar y procesar el cambio.”  
**Después abro:** [src\auth\auth.service.ts](./src/auth/auth.service.ts#L255).

### PASO 23 — Validar el código y cambiar contraseña

**Archivo:** [src\auth\auth.service.ts](./src/auth/auth.service.ts#L255)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\auth\auth.service.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** método `restablecerPassword()`, líneas **255–319**.  
**Lo que digo:** “El servicio confirma que el código sea correcto y no haya vencido. Luego cifra la nueva contraseña antes de guardarla.”  
**Después abro:** [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L270).

### PASO 24 — Guardar el cambio y consumir el código

**Archivo:** [src\usuarios\usuarios.service.ts](./src/usuarios/usuarios.service.ts#L270)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\usuarios\usuarios.service.ts`  
**Estado:** 🟠 M — MODIFICADO  
**Código que selecciono:** método `resetPassword()`, líneas **270–298**; columnas de recuperación en [usuario.entity.ts](./src/usuarios/entities/usuario.entity.ts#L78), líneas **78–100**.  
**Lo que digo:** “La contraseña se actualiza y el código se borra en la misma operación. Así ese código no puede volver a utilizarse.”  
**Después abro:** [src\database\database.module.ts](./src/database/database.module.ts#L1).

### PASO 25 — Conexión a datos y pruebas en Swagger

**Archivo:** [src\database\database.module.ts](./src/database/database.module.ts#L1)  
**Ruta completa:** `C:\Users\USER\Downloads\PROYECTO TIENDA BACKEND\tienda_pbA\src\database\database.module.ts`  
**Estado:** ⚪ C — CONTEXTO  
**Código que selecciono:** configuración de TypeORM, líneas **1–24**.  
**Lo que digo:** “La aplicación usa TypeORM para conectarse a MySQL y leer la configuración del entorno. No voy a mostrar credenciales ni abrir `.env`.”  
**Después abro:** [README.md](./README.md#L47) para las pruebas de Swagger.

---

## PRUEBAS FINALES EN SWAGGER

Abre `http://localhost:3000/api/docs`, busca **Autenticación** y muestra las operaciones en este orden. Usa una cuenta de prueba propia; no muestres contraseñas, tokens ni códigos de otra persona.

1. **Solicitar OTP de inicio — `POST /api/auth/solicitar-otp`**  
   Envía `{"email":"tu-correo-de-prueba"}`. Muestra la respuesta de solicitud procesada y el correo recibido con un código de seis dígitos.
2. **Verificar OTP — `POST /api/auth/verificar-otp`**  
   Envía el mismo correo y el código recibido: `{"email":"tu-correo-de-prueba","otpCode":"123456"}` (reemplaza el ejemplo por el código real). Muestra la respuesta exitosa con `access_token`. No compartas el token en la exposición.
3. **Solicitar recuperación — `POST /api/auth/solicitar-reset-password`**  
   Envía `{"email":"tu-correo-de-prueba"}`. Muestra la respuesta general y el correo de recuperación con el código temporal.
4. **Restablecer contraseña — `POST /api/auth/restablecer-password`**  
   Envía `{"email":"tu-correo-de-prueba","otpCode":"123456","nuevaPassword":"NuevaClavePrueba2026!"}` con el código real recibido. Muestra el mensaje de contraseña restablecida y explica que el código queda consumido.
5. **Comprobación opcional del uso único**  
   Repite la petición de restablecimiento con el mismo código. Muestra que el código usado ya no permite repetir el cambio.

**Resultados que debo destacar:** la solicitud produce un correo con un OTP; el OTP correcto permite continuar; el código vencido, incorrecto o ya utilizado no se acepta; y el restablecimiento confirma el cambio sin devolver la contraseña.

**Cierre que digo:** “El flujo valida los datos, envía un código temporal y lo comprueba antes de permitir el acceso o cambiar la contraseña. El código vence, tiene intentos limitados y solo se puede utilizar una vez.”

**Nota:** `.env.example` aparece como modificado en Git, pero no es necesario abrirlo. No muestres el archivo `.env` ni secretos durante la presentación.
