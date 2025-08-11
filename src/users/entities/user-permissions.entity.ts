import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './user.entity';
import { Permission } from 'src/permissions/entities/permission.entity';

@Entity()
export class UserPermissions {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.permissions, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Permission, (permission) => permission.id, {
    eager: true,
    onDelete: 'CASCADE',
  })
  permission: Permission;
}
