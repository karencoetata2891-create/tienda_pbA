import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import Handlebars from 'handlebars';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(private readonly configService: ConfigService) {}

  private createTransporter() {
    const port = Number(this.configService.get<string>('MAIL_PORT', '587'));

    return nodemailer.createTransport({
      host: this.configService.get<string>('MAIL_HOST', 'smtp.gmail.com'),
      port,
      secure: port === 465,
      requireTLS: port === 587,
      auth: {
        user: this.configService.getOrThrow<string>('MAIL_USER'),
        pass: this.configService.getOrThrow<string>('MAIL_PASS'),
      },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 15000,
    });
  }

  private async sendTemplateEmail(
    to: string,
    subject: string,
    templateName: string,
    context: Record<string, unknown>,
  ): Promise<void> {
    try {
      const templatePath = join(
        process.cwd(),
        'src',
        'mail',
        'template',
        templateName,
      );

      const templateContent = await readFile(templatePath, 'utf8');

      const template = Handlebars.compile(templateContent);
      const html = template(context);

      const transporter = this.createTransporter();

      await transporter.sendMail({
        from:
          this.configService.get<string>('MAIL_FROM') ||
          this.configService.getOrThrow<string>('MAIL_USER'),
        to,
        subject,
        html,
      });

      this.logger.log('Correo enviado correctamente');
    } catch (error) {
      this.logger.error(
        'Error al enviar correo',
        error instanceof Error ? error.stack : String(error),
      );

      throw new InternalServerErrorException(
        'No se pudo enviar el correo electrónico',
      );
    }
  }

  async sendOtpEmail(
    to: string,
    nombre: string,
    otpCode: string,
  ): Promise<void> {
    await this.sendTemplateEmail(
      to,
      'Código de verificación - Tienda',
      'otp.hbs',
      {
        nombre,
        otpCode,
        expirationMinutes: 10,
      },
    );
  }

  async sendResetPasswordEmail(
    to: string,
    nombre: string,
    otpCode: string,
  ): Promise<void> {
    await this.sendTemplateEmail(
      to,
      'Recuperación de contraseña - Tienda',
      'reset-password.hbs',
      {
        nombre,
        otpCode,
        expirationMinutes: 10,
      },
    );
  }
}
