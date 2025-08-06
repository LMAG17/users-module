import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { UserPermissions } from './user-permissions.entity';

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

  @Column()
  phoneNumber: string;

  @Column()
  company: string;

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
