import { MigrationInterface, QueryRunner } from "typeorm";

export class AddInfoAbout1797192396239 implements MigrationInterface {
    name = 'AddInfoAbout1797192396239'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "info" ADD "about" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "info" DROP COLUMN "about"`);
    }

}
