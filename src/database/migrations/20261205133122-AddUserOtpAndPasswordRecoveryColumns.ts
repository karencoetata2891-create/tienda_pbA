import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

const USER_TABLE = 'usuarios';
const CODE_HASH_LENGTH = '64';

export class AddUserOtpAndPasswordRecoveryColumns20261205133122
  implements MigrationInterface
{
  async up(queryRunner: QueryRunner): Promise<void> {
    if (!(await queryRunner.hasTable(USER_TABLE))) {
      throw new Error(`Required table "${USER_TABLE}" does not exist`);
    }

    const columnsToAdd = [
      new TableColumn({
        name: 'otpCode',
        type: 'varchar',
        length: CODE_HASH_LENGTH,
        isNullable: true,
      }),
      new TableColumn({
        name: 'otpExpiresAt',
        type: 'datetime',
        isNullable: true,
      }),
      new TableColumn({
        name: 'otpAttempts',
        type: 'tinyint',
        unsigned: true,
        default: 0,
      }),
      new TableColumn({
        name: 'resetPasswordCode',
        type: 'varchar',
        length: CODE_HASH_LENGTH,
        isNullable: true,
      }),
      new TableColumn({
        name: 'resetPasswordExpiresAt',
        type: 'datetime',
        isNullable: true,
      }),
      new TableColumn({
        name: 'resetPasswordAttempts',
        type: 'tinyint',
        unsigned: true,
        default: 0,
      }),
    ];

    for (const column of columnsToAdd) {
      if (!(await queryRunner.hasColumn(USER_TABLE, column.name))) {
        await queryRunner.addColumn(USER_TABLE, column);
      }
    }

    await this.ensureHashColumnIsWideEnough(queryRunner, 'otpCode');
    await this.ensureHashColumnIsWideEnough(
      queryRunner,
      'resetPasswordCode',
    );
    await this.ensureNullableDateColumn(queryRunner, 'otpExpiresAt');
    await this.ensureNullableDateColumn(
      queryRunner,
      'resetPasswordExpiresAt',
    );
    await this.validateAttemptColumn(queryRunner, 'otpAttempts');
    await this.validateAttemptColumn(queryRunner, 'resetPasswordAttempts');
  }

  async down(): Promise<void> {
    throw new Error(
      'This additive migration is intentionally irreversible to preserve user data.',
    );
  }

  private async ensureHashColumnIsWideEnough(
    queryRunner: QueryRunner,
    columnName: string,
  ): Promise<void> {
    const table = await queryRunner.getTable(USER_TABLE);
    const column = table?.findColumnByName(columnName);
    if (!column || column.type.toLowerCase() !== 'varchar') {
      throw new Error(
        `Column "${columnName}" must exist as VARCHAR before it can be widened`,
      );
    }

    const currentLength = Number(column.length);
    if (!Number.isFinite(currentLength)) {
      throw new Error(`Column "${columnName}" has an unrecognized length`);
    }

    if (currentLength >= Number(CODE_HASH_LENGTH) && column.isNullable) {
      return;
    }

    const widenedColumn = column.clone();
    widenedColumn.length = CODE_HASH_LENGTH;
    widenedColumn.isNullable = true;
    await queryRunner.changeColumn(USER_TABLE, column, widenedColumn);
  }

  private async ensureNullableDateColumn(
    queryRunner: QueryRunner,
    columnName: string,
  ): Promise<void> {
    const table = await queryRunner.getTable(USER_TABLE);
    const column = table?.findColumnByName(columnName);
    if (!column || column.type.toLowerCase() !== 'datetime') {
      throw new Error(
        `Column "${columnName}" must exist with type datetime`,
      );
    }

    if (!column.isNullable) {
      const nullableColumn = column.clone();
      nullableColumn.isNullable = true;
      await queryRunner.changeColumn(USER_TABLE, column, nullableColumn);
    }
  }

  private async validateAttemptColumn(
    queryRunner: QueryRunner,
    columnName: string,
  ): Promise<void> {
    const table = await queryRunner.getTable(USER_TABLE);
    const column = table?.findColumnByName(columnName);
    if (
      !column ||
      column.type.toLowerCase() !== 'tinyint' ||
      !column.unsigned ||
      column.isNullable ||
      (column.default !== 0 && column.default !== '0')
    ) {
      throw new Error(
        `Column "${columnName}" must be a NOT NULL TINYINT UNSIGNED`,
      );
    }
  }
}
