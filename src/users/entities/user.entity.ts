import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserPermissions } from './user-permissions.entity';
import * as bcrypt from 'bcrypt';
import { Company } from 'src/companies/entities/company.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
  }

  @Column()
  phoneNumber: string;

  @ManyToOne(() => Company, (company) => company.users)
  company: Company;

  @Column()
  position: string;

  @OneToMany(() => UserPermissions, (userPermissions) => userPermissions.user, {
    nullable: true,
    eager: true,
    cascade: true,
    onDelete: 'CASCADE',
  })
  permissions: UserPermissions[];
}
